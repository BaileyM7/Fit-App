-- Migration: Create user_stats table
-- Denormalized cache for fast dashboard reads
-- Recalculate from xp_events + workout_sessions if drift occurs

CREATE TABLE user_stats (
  user_id         UUID PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,
  total_xp        INT NOT NULL DEFAULT 0,
  level           INT NOT NULL DEFAULT 1,
  current_streak  INT NOT NULL DEFAULT 0,
  longest_streak  INT NOT NULL DEFAULT 0,
  last_workout_at TIMESTAMPTZ,
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);
