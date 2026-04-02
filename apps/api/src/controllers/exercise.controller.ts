import type { Request, Response, NextFunction } from 'express';
import type { ApiResponse, Exercise, MuscleRegion, ExerciseDifficulty } from '@gerk/shared';
import { ExerciseRepository } from '../repositories/exercise.repo';
import { NotFoundError, ValidationError } from '../utils/errors';

const VALID_MUSCLE_GROUPS: MuscleRegion[] = ['chest', 'back', 'shoulders', 'arms', 'core', 'legs'];
const VALID_DIFFICULTIES: ExerciseDifficulty[] = ['beginner', 'intermediate', 'advanced'];

export class ExerciseController {
  private exerciseRepo = new ExerciseRepository();

  list = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { muscleGroup, difficulty, equipment } = req.query;

      // Validate optional filters
      if (muscleGroup && !VALID_MUSCLE_GROUPS.includes(muscleGroup as MuscleRegion)) {
        throw new ValidationError({ muscleGroup: `Must be one of: ${VALID_MUSCLE_GROUPS.join(', ')}` });
      }
      if (difficulty && !VALID_DIFFICULTIES.includes(difficulty as ExerciseDifficulty)) {
        throw new ValidationError({ difficulty: `Must be one of: ${VALID_DIFFICULTIES.join(', ')}` });
      }

      const exercises = await this.exerciseRepo.findAll({
        muscleGroup: muscleGroup as MuscleRegion | undefined,
        difficulty: difficulty as ExerciseDifficulty | undefined,
        equipment: equipment as string | undefined,
      });

      const response: ApiResponse<Exercise[]> = {
        success: true,
        data: exercises,
      };

      res.status(200).json(response);
    } catch (err) {
      next(err);
    }
  };

  getById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { exerciseId } = req.params;

      if (!exerciseId) {
        throw new ValidationError({ exerciseId: 'Exercise ID is required' });
      }

      const exercise = await this.exerciseRepo.findById(exerciseId);

      if (!exercise) {
        throw new NotFoundError('Exercise', exerciseId);
      }

      const response: ApiResponse<Exercise> = {
        success: true,
        data: exercise,
      };

      res.status(200).json(response);
    } catch (err) {
      next(err);
    }
  };
}
