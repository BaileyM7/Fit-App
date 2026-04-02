-- Migration: Create profiles table
-- Extends Supabase auth.users with app-specific profile data

CREATE TABLE profiles (
  id            UUID PRIMARY KEY,               -- matches auth.users.id
  display_name  TEXT NOT NULL,
  avatar_url    TEXT,
  tier          TEXT NOT NULL DEFAULT 'free'
                  CHECK (tier IN ('free', 'pro')),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);
