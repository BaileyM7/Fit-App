-- Migration: Create body_scans table
-- Stores AI analysis results for user body scan photos

CREATE TABLE body_scans (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  photo_url       TEXT NOT NULL,
  scan_type       TEXT NOT NULL CHECK (scan_type IN ('front', 'side')),
  ai_provider     TEXT NOT NULL DEFAULT 'openai',
  ai_model        TEXT NOT NULL,
  results         JSONB NOT NULL DEFAULT '{}',
  status          TEXT NOT NULL DEFAULT 'pending'
                    CHECK (status IN ('pending', 'processing', 'completed', 'failed')),
  error_message   TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_body_scans_user_date ON body_scans (user_id, created_at DESC);
CREATE INDEX idx_body_scans_status ON body_scans (status) WHERE status != 'completed';
