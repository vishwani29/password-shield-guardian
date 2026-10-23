DROP POLICY IF EXISTS "Anyone can record anonymous check stats" ON public.password_check_stats;

CREATE POLICY "Anyone can record anonymous check stats"
  ON public.password_check_stats
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    password_length BETWEEN 0 AND 500
    AND strength_category IN ('Weak', 'Medium', 'Strong')
    AND check_time IS NOT NULL
  );
