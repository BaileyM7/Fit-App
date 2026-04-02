-- Migration: Create workout_sessions table
-- Records of users completing workout plans
-- Phase 2: verified + device_data columns for Apple Watch integration

CREATE TABLE workout_sessions (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  plan_id         UUID NOT NULL REFERENCES workout_plans(id) ON DELETE RESTRICT,
  started_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  completed_at    TIMESTAMPTZ,
  verified        BOOLEAN NOT NULL DEFAULT false,
  device_data     JSONB
);

CREATE INDEX idx_sessions_user ON workout_sessions (user_id, started_at DESC);
