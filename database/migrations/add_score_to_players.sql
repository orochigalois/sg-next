-- Migration: Add score column to players table
-- This migration safely adds the score column if it doesn't exist

-- Check if score column exists, if not add it
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 
        FROM information_schema.columns 
        WHERE table_name='players' 
        AND column_name='score'
    ) THEN
        ALTER TABLE players ADD COLUMN score INTEGER NOT NULL DEFAULT 0;
    END IF;
END $$;

-- Update any existing players to have a default score of 0
UPDATE players SET score = 0 WHERE score IS NULL;
