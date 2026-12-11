-- Supabase PostgreSQL Schema for Personal Portfolio V2
-- Run this in Supabase Dashboard -> SQL Editor

CREATE TABLE IF NOT EXISTS public.portfolio_data (
  id UUID PRIMARY KEY,
  data JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable Row Level Security (blocks unrestricted public/anon access;
-- Express backend uses SUPABASE_SECRET_KEY which bypasses RLS safely).
ALTER TABLE public.portfolio_data ENABLE ROW LEVEL SECURITY;
