// Types
export type { User, UserStats, XPLevel, UserTier } from './types/user';
export type {
  MuscleRegion,
  ScanType,
  ScanStatus,
  AIProvider,
  RegionAssessment,
  BodyComposition,
  ScanResult,
} from './types/scan';
export type {
  Exercise,
  PlanExercise,
  WorkoutPlan,
  WorkoutSession,
  PlanStatus,
  ExerciseDifficulty,
} from './types/workout';
export type { XPEvent, XPEventType } from './types/xp';
export type {
  ApiResponse,
  ApiErrorResponse,
  PaginatedResponse,
  PaginationParams,
} from './types/api';

// Constants
export { XP_LEVELS, XP_AWARDS } from './constants/xp';
export type { LevelThreshold } from './constants/xp';

// Validators
export {
  scanTypeSchema,
  createScanSchema,
  scanIdParamSchema,
  scanListQuerySchema,
} from './validators/scan';
export type { CreateScanInput, ScanIdParam, ScanListQuery } from './validators/scan';

export {
  generatePlanSchema,
  planIdParamSchema,
  updatePlanSchema,
  startSessionSchema,
  completeSessionSchema,
} from './validators/workout';
export type {
  GeneratePlanInput,
  PlanIdParam,
  UpdatePlanInput,
  StartSessionInput,
  CompleteSessionInput,
} from './validators/workout';
