import { pool } from '../config/database';
import type { Exercise, MuscleRegion, ExerciseDifficulty } from '@gerk/shared';

export interface ExerciseFilters {
  muscleGroup?: MuscleRegion;
  difficulty?: ExerciseDifficulty;
  equipment?: string;
}

function mapRow(row: Record<string, unknown>): Exercise {
  return {
    id: row.id as string,
    name: row.name as string,
    muscleGroups: row.muscle_groups as MuscleRegion[],
    equipment: (row.equipment as string) ?? null,
    difficulty: row.difficulty as ExerciseDifficulty,
    instructions: (row.instructions as string) ?? null,
    demoUrl: (row.demo_url as string) ?? null,
  };
}

export class ExerciseRepository {
  async findAll(filters?: ExerciseFilters): Promise<Exercise[]> {
    const conditions: string[] = [];
    const params: unknown[] = [];
    let paramIndex = 1;

    if (filters?.muscleGroup) {
      conditions.push(`$${paramIndex}::text = ANY(muscle_groups)`);
      params.push(filters.muscleGroup);
      paramIndex++;
    }

    if (filters?.difficulty) {
      conditions.push(`difficulty = $${paramIndex}`);
      params.push(filters.difficulty);
      paramIndex++;
    }

    if (filters?.equipment) {
      conditions.push(`equipment = $${paramIndex}`);
      params.push(filters.equipment);
      paramIndex++;
    }

    const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    const { rows } = await pool.query(
      `SELECT * FROM exercises ${where} ORDER BY name`,
      params,
    );
    return rows.map(mapRow);
  }

  async findById(exerciseId: string): Promise<Exercise | null> {
    const { rows } = await pool.query(
      `SELECT * FROM exercises WHERE id = $1`,
      [exerciseId],
    );
    return rows.length ? mapRow(rows[0]) : null;
  }

  async findByMuscleGroups(muscleGroups: MuscleRegion[]): Promise<Exercise[]> {
    const { rows } = await pool.query(
      `SELECT * FROM exercises WHERE muscle_groups && $1::text[] ORDER BY name`,
      [muscleGroups],
    );
    return rows.map(mapRow);
  }
}
