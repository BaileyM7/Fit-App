-- Migration: Create workout_plan_exercises junction table
-- Links exercises to plans with sets/reps/rest configuration

CREATE TABLE workout_plan_exercises (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  plan_id         UUID NOT NULL REFERENCES workout_plans(id) ON DELETE CASCADE,
  exercise_id     UUID NOT NULL REFERENCES exercises(id) ON DELETE RESTRICT,
  order_index     INT NOT NULL,
  sets            INT NOT NULL,
  reps            INT NOT NULL,
  rest_seconds    INT NOT NULL DEFAULT 60,
  notes           TEXT
);

CREATE INDEX idx_wpe_plan ON workout_plan_exercises (plan_id, order_index);
