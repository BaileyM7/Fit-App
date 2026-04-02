export type MuscleRegion = 'chest' | 'back' | 'shoulders' | 'arms' | 'core' | 'legs';

export type ScanType = 'front' | 'side';

export type ScanStatus = 'pending' | 'processing' | 'completed' | 'failed';

export type AIProvider = 'openai' | 'anthropic';

export interface RegionAssessment {
  rating: number; // 1-5
  note: string;
}

export interface BodyComposition {
  overallBodyFatEstimate: string;
  muscleGroups: Record<MuscleRegion, RegionAssessment>;
  focusAreas: MuscleRegion[];
  confidence: number; // 0-1
}

export interface ScanResult {
  id: string;
  userId: string;
  photoUrl: string;
  scanType: ScanType;
  aiProvider: AIProvider;
  aiModel: string;
  results: BodyComposition;
  status: ScanStatus;
  errorMessage: string | null;
  createdAt: string;
}
