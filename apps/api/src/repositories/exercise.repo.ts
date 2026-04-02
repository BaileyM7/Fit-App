import type { Exercise, MuscleRegion, ExerciseDifficulty } from '@gerk/shared';

export interface ExerciseFilters {
  muscleGroup?: MuscleRegion;
  difficulty?: ExerciseDifficulty;
  equipment?: string;
}

export class ExerciseRepository {
  async findAll(_filters?: ExerciseFilters): Promise<Exercise[]> {
    // TODO: SELECT * FROM exercises WHERE ... (dynamic filters)
    throw new Error('Not implemented');
  }

  async findById(_exerciseId: string): Promise<Exercise | null> {
    // TODO: SELECT * FROM exercises WHERE id = $1
    throw new Error('Not implemented');
  }

  async findByMuscleGroups(_muscleGroups: MuscleRegion[]): Promise<Exercise[]> {
    // TODO: SELECT * FROM exercises WHERE muscle_groups && $1::text[]
    throw new Error('Not implemented');
  }
}
