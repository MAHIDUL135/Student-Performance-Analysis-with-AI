-- Add email column to teacher_feedback table
ALTER TABLE public.teacher_feedback 
ADD COLUMN teacher_email TEXT;