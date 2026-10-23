import { createServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";

export interface CheckStats {
  totalChecks: number;
  weak: number;
  medium: number;
  strong: number;
}

/**
 * Anonymous aggregate statistics for completed password checks.
 * Only counts are returned — never any password data.
 */
export const getCheckStats = createServerFn({ method: "GET" }).handler(
  async (): Promise<CheckStats> => {
    const { data, error } = await supabase
      .rpc("get_password_check_stats")
      .single();

    if (error) {
      console.error("Failed to load check stats:", error.message);
      throw new Error("Statistics are temporarily unavailable.");
    }

    return {
      totalChecks: Number(data?.total_checks ?? 0),
      weak: Number(data?.weak_count ?? 0),
      medium: Number(data?.medium_count ?? 0),
      strong: Number(data?.strong_count ?? 0),
    };
  },
);

/** Map a 0-100 analysis score to the stored strength category. */
export function strengthCategory(score: number): "Weak" | "Medium" | "Strong" {
  if (score >= 65) return "Strong";
  if (score >= 45) return "Medium";
  return "Weak";
}
