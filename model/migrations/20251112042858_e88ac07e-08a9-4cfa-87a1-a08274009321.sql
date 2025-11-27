-- Create teacher_feedback table
CREATE TABLE public.teacher_feedback (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  user_id UUID NOT NULL,
  feedback TEXT NOT NULL,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.teacher_feedback ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view feedback for their students"
ON public.teacher_feedback
FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM public.students
    WHERE students.id = teacher_feedback.student_id
    AND students.user_id = auth.uid()
  )
);

CREATE POLICY "Users can insert feedback for their students"
ON public.teacher_feedback
FOR INSERT
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.students
    WHERE students.id = teacher_feedback.student_id
    AND students.user_id = auth.uid()
  ) AND auth.uid() = user_id
);

CREATE POLICY "Users can update their own feedback"
ON public.teacher_feedback
FOR UPDATE
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own feedback"
ON public.teacher_feedback
FOR DELETE
USING (auth.uid() = user_id);

-- Admins can manage all feedback
CREATE POLICY "Admins can manage all feedback"
ON public.teacher_feedback
FOR ALL
USING (has_role(auth.uid(), 'admin'::app_role));

-- Create trigger for updated_at
CREATE TRIGGER update_teacher_feedback_updated_at
BEFORE UPDATE ON public.teacher_feedback
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();