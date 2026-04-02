import type { BodyComposition, AIProvider, MuscleRegion } from '@gerk/shared';
import { env } from '../config/env';
import { AppError } from '../utils/errors';

const ANALYSIS_PROMPT = `You are an expert fitness and body composition analyst. Analyze this body scan photo and return a JSON object with the following structure:

{
  "overallBodyFatEstimate": "string describing estimated body fat percentage range",
  "muscleGroups": {
    "chest": { "rating": 1-5, "note": "brief assessment" },
    "back": { "rating": 1-5, "note": "brief assessment" },
    "shoulders": { "rating": 1-5, "note": "brief assessment" },
    "arms": { "rating": 1-5, "note": "brief assessment" },
    "core": { "rating": 1-5, "note": "brief assessment" },
    "legs": { "rating": 1-5, "note": "brief assessment" }
  },
  "focusAreas": ["array of muscle region names that need the most improvement"],
  "confidence": 0.0-1.0
}

Rating scale: 1 = underdeveloped, 2 = below average, 3 = average, 4 = above average, 5 = well developed.
Focus areas should list the 2-3 weakest muscle groups.
Return ONLY valid JSON, no markdown or extra text.`;

/**
 * Provider-agnostic interface for AI vision analysis.
 * Swap providers by changing AI_PROVIDER env var — no code changes needed.
 */
export interface AIVisionProvider {
  analyzeBody(imageUrl: string, scanType: 'front' | 'side'): Promise<BodyComposition>;
}

class OpenAIProvider implements AIVisionProvider {
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async analyzeBody(imageUrl: string, scanType: 'front' | 'side'): Promise<BodyComposition> {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        messages: [
          {
            role: 'system',
            content: ANALYSIS_PROMPT,
          },
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: `This is a ${scanType} view body scan. Please analyze it.`,
              },
              {
                type: 'image_url',
                image_url: { url: imageUrl },
              },
            ],
          },
        ],
        max_tokens: 1024,
        temperature: 0.3,
      }),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      throw new AppError(502, 'AI_PROVIDER_ERROR', `OpenAI API error: ${response.status} ${errorBody}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    if (!content) {
      throw new AppError(502, 'AI_PROVIDER_ERROR', 'OpenAI returned empty response');
    }

    return parseAIResponse(content);
  }
}

class AnthropicProvider implements AIVisionProvider {
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async analyzeBody(imageUrl: string, scanType: 'front' | 'side'): Promise<BodyComposition> {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': this.apiKey,
        'Content-Type': 'application/json',
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1024,
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'image',
                source: { type: 'url', url: imageUrl },
              },
              {
                type: 'text',
                text: `${ANALYSIS_PROMPT}\n\nThis is a ${scanType} view body scan. Please analyze it.`,
              },
            ],
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      throw new AppError(502, 'AI_PROVIDER_ERROR', `Anthropic API error: ${response.status} ${errorBody}`);
    }

    const data = await response.json();
    const content = data.content?.[0]?.text;
    if (!content) {
      throw new AppError(502, 'AI_PROVIDER_ERROR', 'Anthropic returned empty response');
    }

    return parseAIResponse(content);
  }
}

const VALID_MUSCLE_REGIONS: MuscleRegion[] = ['chest', 'back', 'shoulders', 'arms', 'core', 'legs'];

function parseAIResponse(raw: string): BodyComposition {
  // Strip any markdown code fences the AI may have added
  const cleaned = raw.replace(/```(?:json)?\s*/g, '').replace(/```\s*/g, '').trim();

  let parsed: unknown;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    throw new AppError(502, 'AI_PARSE_ERROR', `Failed to parse AI response as JSON: ${cleaned.slice(0, 200)}`);
  }

  const obj = parsed as Record<string, unknown>;

  // Validate structure
  if (
    typeof obj.overallBodyFatEstimate !== 'string' ||
    typeof obj.muscleGroups !== 'object' ||
    !Array.isArray(obj.focusAreas) ||
    typeof obj.confidence !== 'number'
  ) {
    throw new AppError(502, 'AI_PARSE_ERROR', 'AI response missing required fields');
  }

  const muscleGroups = obj.muscleGroups as Record<string, { rating: number; note: string }>;

  // Ensure all 6 muscle regions exist with valid data
  for (const region of VALID_MUSCLE_REGIONS) {
    if (!muscleGroups[region] || typeof muscleGroups[region].rating !== 'number') {
      muscleGroups[region] = { rating: 3, note: 'Unable to assess from this angle' };
    }
    // Clamp rating to 1-5
    muscleGroups[region].rating = Math.max(1, Math.min(5, Math.round(muscleGroups[region].rating)));
  }

  // Validate focusAreas
  const focusAreas = (obj.focusAreas as string[]).filter(
    (area): area is MuscleRegion => VALID_MUSCLE_REGIONS.includes(area as MuscleRegion),
  );

  return {
    overallBodyFatEstimate: obj.overallBodyFatEstimate as string,
    muscleGroups: muscleGroups as BodyComposition['muscleGroups'],
    focusAreas: focusAreas.length > 0 ? focusAreas : ['core', 'legs'],
    confidence: Math.max(0, Math.min(1, obj.confidence as number)),
  };
}

export class AIService {
  private providers: Record<AIProvider, AIVisionProvider | null>;
  private defaultProvider: AIProvider;

  constructor() {
    this.defaultProvider = env.AI_PROVIDER;
    this.providers = {
      openai: env.OPENAI_API_KEY ? new OpenAIProvider(env.OPENAI_API_KEY) : null,
      anthropic: env.ANTHROPIC_API_KEY ? new AnthropicProvider(env.ANTHROPIC_API_KEY) : null,
    };
  }

  async analyzeBody(
    imageUrl: string,
    scanType: 'front' | 'side',
    provider?: AIProvider,
  ): Promise<BodyComposition> {
    const selectedProvider = provider ?? this.defaultProvider;
    const impl = this.providers[selectedProvider];

    if (!impl) {
      throw new AppError(
        500,
        'AI_PROVIDER_NOT_CONFIGURED',
        `AI provider '${selectedProvider}' is not configured. Set the appropriate API key.`,
      );
    }

    return impl.analyzeBody(imageUrl, scanType);
  }

  getModel(provider?: AIProvider): string {
    const selected = provider ?? this.defaultProvider;
    return selected === 'openai' ? 'gpt-4o' : 'claude-sonnet-4-20250514';
  }

  getProvider(provider?: AIProvider): AIProvider {
    return provider ?? this.defaultProvider;
  }
}
