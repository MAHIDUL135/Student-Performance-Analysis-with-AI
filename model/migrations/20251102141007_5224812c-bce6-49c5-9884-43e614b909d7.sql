-- Add english and history score columns to students table
ALTER TABLE public.students 
ADD COLUMN english_score INTEGER,
ADD COLUMN history_score INTEGER;