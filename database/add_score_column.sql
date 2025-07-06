-- Add score column to players table
-- Run this in your Supabase SQL Editor

ALTER TABLE players ADD COLUMN IF NOT EXISTS score INTEGER NOT NULL DEFAULT 0;

-- Update any existing players to have a default score of 0 (if needed)
UPDATE players SET score = 0 WHERE score IS NULL;
