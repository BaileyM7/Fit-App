-- Migration: Create xp_events table
-- Append-only audit log of all XP awards

CREATE TABLE xp_events (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  session_id      UUID REFERENCES workout_sessions(id) ON DELETE SET NULL,
  event_type      TEXT NOT NULL CHECK (event_type IN (
                    'workout_completed', 'streak_bonus', 'scan_completed',
                    'level_up', 'manual_adjustment'
                  )),
  amount          INT NOT NULL,
  verified        BOOLEAN NOT NULL DEFAULT false,
  metadata        JSONB,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_xp_events_user ON xp_events (user_id, created_at DESC);
