-- Migration: Create workout_plans table
-- AI-generated workout plans linked to body scans

CREATE TABLE workout_plans (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  scan_id         UUID REFERENCES body_scans(id) ON DELETE SET NULL,
  title           TEXT NOT NULL,
  focus_areas     TEXT[] NOT NULL,
  status          TEXT NOT NULL DEFAULT 'active'
                    CHECK (status IN ('active', 'completed', 'archived')),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_workout_plans_user ON workout_plans (user_id, created_at DESC);
