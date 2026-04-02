-- Migration: Create exercises table
-- Shared exercise catalog (not user-specific)

CREATE TABLE exercises (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name            TEXT NOT NULL UNIQUE,
  muscle_groups   TEXT[] NOT NULL,
  equipment       TEXT,
  difficulty      TEXT NOT NULL CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
  instructions    TEXT,
  demo_url        TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_exercises_muscle ON exercises USING GIN (muscle_groups);
