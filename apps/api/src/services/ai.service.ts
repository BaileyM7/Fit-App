import type { BodyComposition, AIProvider } from '@gerk/shared';

/**
 * Provider-agnostic interface for AI vision analysis.
 * Swap providers by changing AI_PROVIDER env var — no code changes needed.
 */
export interface AIVisionProvider {
  analyzeBody(imageUrl: string, scanType: 'front' | 'side'): Promise<BodyComposition>;
}

export class AIService {
  // TODO: Accept provider config in constructor
  // TODO: Instantiate OpenAIProvider or ClaudeProvider based on config

  async analyzeBody(
    _imageUrl: string,
    _scanType: 'front' | 'side',
    _provider?: AIProvider,
  ): Promise<BodyComposition> {
    // TODO: Call the configured AI provider with structured prompt
    // TODO: Parse and validate response against BodyComposition schema
    // TODO: Return typed result
    throw new Error('Not implemented');
  }
}
