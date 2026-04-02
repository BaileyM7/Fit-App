import type { WorkoutPlan, PlanStatus, MuscleRegion, Exercise } from '@gerk/shared';
import { XP_LEVELS } from '@gerk/shared';
import { PlanRepository } from '../repositories/plan.repo';
import type { InsertPlanExerciseParams } from '../repositories/plan.repo';
import { ScanRepository } from '../repositories/scan.repo';
import { ExerciseRepository } from '../repositories/exercise.repo';
import { StatsRepository } from '../repositories/stats.repo';
import { NotFoundError, ForbiddenError, AppError } from '../utils/errors';

interface DifficultyConfig {
  sets: number;
  reps: number;
  restSeconds: number;
}

const DIFFICULTY_CONFIG: Record<string, DifficultyConfig> = {
  beginner:     { sets: 3, reps: 10, restSeconds: 60 },
  intermediate: { sets: 4, reps: 8,  restSeconds: 90 },
  advanced:     { sets: 5, reps: 6,  restSeconds: 120 },
};

export class PlanService {
  private planRepo = new PlanRepository();
  private scanRepo = new ScanRepository();
  private exerciseRepo = new ExerciseRepository();
  private statsRepo = new StatsRepository();

  async generate(userId: string, scanId: string): Promise<WorkoutPlan> {
    // 1. Fetch scan results to get focus areas
    const scan = await this.scanRepo.findById(scanId);
    if (!scan) {
      throw new NotFoundError('Scan', scanId);
    }
    if (scan.userId !== userId) {
      throw new ForbiddenError('You do not have access to this scan');
    }
    if (scan.status !== 'completed' || !scan.results) {
      throw new AppError(400, 'SCAN_NOT_READY', 'Scan analysis is not yet complete');
    }

    const focusAreas = scan.results.focusAreas;

    // 2. Determine user level for sets/reps configuration
    const stats = await this.statsRepo.findByUser(userId);
    const userLevel = stats ? this.getLevelName(stats.level) : 'beginner';
    const config = DIFFICULTY_CONFIG[userLevel] ?? DIFFICULTY_CONFIG.beginner;

    // 3. Query exercises matching focus area muscle groups
    const allExercises = await this.exerciseRepo.findByMuscleGroups(focusAreas);

    // 4. Select 3-5 exercises: spread across focus areas
    const selectedExercises = this.selectExercises(allExercises, focusAreas);

    if (selectedExercises.length === 0) {
      throw new AppError(400, 'NO_EXERCISES', 'No exercises found for the identified focus areas');
    }

    // 5. Build plan title
    const areaNames = focusAreas.map((a) => a.charAt(0).toUpperCase() + a.slice(1));
    const title = `${areaNames.join(' & ')} Focus Workout`;

    // 6. Insert plan
    const plan = await this.planRepo.insert({
      userId,
      scanId,
      title,
      focusAreas,
    });

    // 7. Insert plan exercises
    const exerciseRows: InsertPlanExerciseParams[] = selectedExercises.map(
      (exercise, index) => ({
        planId: plan.id,
        exerciseId: exercise.id,
        orderIndex: index + 1,
        sets: config.sets,
        reps: config.reps,
        restSeconds: config.restSeconds,
        notes: null,
      }),
    );

    await this.planRepo.insertExercises(exerciseRows);

    // 8. Return the complete plan with exercises
    const completePlan = await this.planRepo.findById(plan.id);
    if (!completePlan) {
      throw new AppError(500, 'PLAN_NOT_FOUND', 'Plan was created but could not be retrieved');
    }

    return completePlan;
  }

  private selectExercises(exercises: Exercise[], focusAreas: MuscleRegion[]): Exercise[] {
    const selected: Exercise[] = [];
    const usedIds = new Set<string>();
    const targetCount = Math.min(5, Math.max(3, focusAreas.length + 1));

    // Pick at least one exercise per focus area
    for (const area of focusAreas) {
      const matching = exercises.filter(
        (e) => !usedIds.has(e.id) && e.muscleGroups.includes(area),
      );
      if (matching.length > 0) {
        const pick = matching[0];
        selected.push(pick);
        usedIds.add(pick.id);
      }
    }

    // Fill remaining slots with unused exercises
    for (const exercise of exercises) {
      if (selected.length >= targetCount) break;
      if (!usedIds.has(exercise.id)) {
        selected.push(exercise);
        usedIds.add(exercise.id);
      }
    }

    return selected;
  }

  private getLevelName(level: number): string {
    const threshold = XP_LEVELS.find((t) => t.level === level);
    return threshold?.name ?? 'beginner';
  }

  async getById(planId: string, userId: string): Promise<WorkoutPlan> {
    const plan = await this.planRepo.findById(planId);
    if (!plan) {
      throw new NotFoundError('Plan', planId);
    }
    if (plan.userId !== userId) {
      throw new ForbiddenError('You do not have access to this plan');
    }
    return plan;
  }

  async list(userId: string, status?: PlanStatus): Promise<WorkoutPlan[]> {
    return this.planRepo.findByUser(userId, status);
  }

  async updateStatus(
    planId: string,
    userId: string,
    status: PlanStatus,
  ): Promise<WorkoutPlan> {
    // Verify ownership first
    const existing = await this.planRepo.findById(planId);
    if (!existing) {
      throw new NotFoundError('Plan', planId);
    }
    if (existing.userId !== userId) {
      throw new ForbiddenError('You do not have access to this plan');
    }

    return this.planRepo.updateStatus(planId, status);
  }

  async remove(planId: string, userId: string): Promise<void> {
    const existing = await this.planRepo.findById(planId);
    if (!existing) {
      throw new NotFoundError('Plan', planId);
    }
    if (existing.userId !== userId) {
      throw new ForbiddenError('You do not have access to this plan');
    }

    await this.planRepo.remove(planId);
  }
}
