import { pool } from '../config/database';
import type { WorkoutPlan, PlanStatus, MuscleRegion, PlanExercise } from '@gerk/shared';

export interface InsertPlanParams {
  userId: string;
  scanId: string | null;
  title: string;
  focusAreas: MuscleRegion[];
}

export interface InsertPlanExerciseParams {
  planId: string;
  exerciseId: string;
  orderIndex: number;
  sets: number;
  reps: number;
  restSeconds: number;
  notes: string | null;
}

function mapPlanRow(row: Record<string, unknown>, exercises: PlanExercise[] = []): WorkoutPlan {
  return {
    id: row.id as string,
    userId: row.user_id as string,
    scanId: (row.scan_id as string) ?? null,
    title: row.title as string,
    focusAreas: row.focus_areas as MuscleRegion[],
    status: row.status as PlanStatus,
    exercises,
    createdAt: (row.created_at as Date).toISOString(),
  };
}

function mapExerciseRow(row: Record<string, unknown>): PlanExercise {
  return {
    id: row.wpe_id as string,
    exerciseId: row.exercise_id as string,
    name: row.exercise_name as string,
    orderIndex: row.order_index as number,
    sets: row.sets as number,
    reps: row.reps as number,
    restSeconds: row.rest_seconds as number,
    notes: (row.notes as string) ?? null,
  };
}

export class PlanRepository {
  async insert(params: InsertPlanParams): Promise<WorkoutPlan> {
    const { rows } = await pool.query(
      `INSERT INTO workout_plans (user_id, scan_id, title, focus_areas)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [params.userId, params.scanId, params.title, params.focusAreas],
    );
    return mapPlanRow(rows[0]);
  }

  async insertExercises(exercises: InsertPlanExerciseParams[]): Promise<void> {
    if (exercises.length === 0) return;

    const values: unknown[] = [];
    const placeholders: string[] = [];

    exercises.forEach((ex, i) => {
      const base = i * 7;
      placeholders.push(
        `($${base + 1}, $${base + 2}, $${base + 3}, $${base + 4}, $${base + 5}, $${base + 6}, $${base + 7})`,
      );
      values.push(ex.planId, ex.exerciseId, ex.orderIndex, ex.sets, ex.reps, ex.restSeconds, ex.notes);
    });

    await pool.query(
      `INSERT INTO workout_plan_exercises (plan_id, exercise_id, order_index, sets, reps, rest_seconds, notes)
       VALUES ${placeholders.join(', ')}`,
      values,
    );
  }

  async findById(planId: string): Promise<WorkoutPlan | null> {
    const planResult = await pool.query(
      `SELECT * FROM workout_plans WHERE id = $1`,
      [planId],
    );
    if (planResult.rows.length === 0) return null;

    const exerciseResult = await pool.query(
      `SELECT
         wpe.id AS wpe_id,
         wpe.exercise_id,
         e.name AS exercise_name,
         wpe.order_index,
         wpe.sets,
         wpe.reps,
         wpe.rest_seconds,
         wpe.notes
       FROM workout_plan_exercises wpe
       JOIN exercises e ON e.id = wpe.exercise_id
       WHERE wpe.plan_id = $1
       ORDER BY wpe.order_index`,
      [planId],
    );

    return mapPlanRow(planResult.rows[0], exerciseResult.rows.map(mapExerciseRow));
  }

  async findByUser(userId: string, status?: PlanStatus): Promise<WorkoutPlan[]> {
    const params: unknown[] = [userId];
    let sql = `SELECT * FROM workout_plans WHERE user_id = $1`;

    if (status) {
      sql += ` AND status = $2`;
      params.push(status);
    }

    sql += ` ORDER BY created_at DESC`;

    const { rows } = await pool.query(sql, params);
    return rows.map((row: Record<string, unknown>) => mapPlanRow(row));
  }

  async updateStatus(planId: string, status: PlanStatus): Promise<WorkoutPlan> {
    const { rows } = await pool.query(
      `UPDATE workout_plans SET status = $1 WHERE id = $2 RETURNING *`,
      [status, planId],
    );
    return mapPlanRow(rows[0]);
  }

  async remove(planId: string): Promise<void> {
    await pool.query(`DELETE FROM workout_plans WHERE id = $1`, [planId]);
  }
}
