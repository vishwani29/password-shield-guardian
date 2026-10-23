CREATE TABLE public.password_check_stats (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  check_time timestamptz NOT NULL DEFAULT now(),
  password_length integer NOT NULL CHECK (password_length >= 0 AND password_length <= 500),
  strength_category text NOT NULL CHECK (strength_category IN ('Weak', 'Medium', 'Strong'))
);

GRANT SELECT, INSERT ON public.password_check_stats TO anon, authenticated;
GRANT ALL ON public.password_check_stats TO service_role;

ALTER TABLE public.password_check_stats ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can record anonymous check stats"
  ON public.password_check_stats
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Anyone can view check stats"
  ON public.password_check_stats
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE OR REPLACE FUNCTION public.get_password_check_stats()
RETURNS TABLE (total_checks bigint, weak_count bigint, medium_count bigint, strong_count bigint)
LANGUAGE sql
STABLE
SET search_path = public
AS $$
  SELECT
    count(*),
    count(*) FILTER (WHERE strength_category = 'Weak'),
    count(*) FILTER (WHERE strength_category = 'Medium'),
    count(*) FILTER (WHERE strength_category = 'Strong')
  FROM public.password_check_stats;
$$;

GRANT EXECUTE ON FUNCTION public.get_password_check_stats() TO anon, authenticated;
