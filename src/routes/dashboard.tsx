import { createFileRoute, Link } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { Activity, AlertTriangle, ShieldCheck, ShieldAlert, Database, RefreshCw } from "lucide-react";
import { getCheckStats } from "../lib/stats.functions";
import { PageHeader } from "./checker";

const statsQueryOptions = queryOptions({
  queryKey: ["check-stats"],
  queryFn: () => getCheckStats(),
});

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Statistics Dashboard — SecurePass" },
      {
        name: "description",
        content:
          "Anonymous aggregate statistics: total password checks and counts of Weak, Medium and Strong results. No password data is ever stored.",
      },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(statsQueryOptions),
  errorComponent: ({ error }) => (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center">
      <AlertTriangle className="mx-auto h-10 w-10 text-[var(--warning)]" />
      <h1 className="mt-4 font-display text-2xl font-bold">Couldn't load statistics</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        {error instanceof Error ? error.message : "Something went wrong."}
      </p>
      <Link to="/dashboard" className="btn-neon mt-6 inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm">
        <RefreshCw className="h-4 w-4" /> Try again
      </Link>
    </div>
  ),
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center text-muted-foreground">
      No statistics found.
    </div>
  ),
  component: Dashboard,
});

function Dashboard() {
  const { data: stats } = useSuspenseQuery(statsQueryOptions);

  const cards = [
    { label: "Weak", value: stats.weak, icon: ShieldAlert, color: "var(--danger)" },
    { label: "Medium", value: stats.medium, icon: Activity, color: "var(--warning)" },
    { label: "Strong", value: stats.strong, icon: ShieldCheck, color: "var(--neon)" },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Analytics"
        title="Statistics Dashboard"
        subtitle="Anonymous, aggregate results from every completed password check. Passwords themselves are never stored or transmitted."
      />

      <div className="mt-10 grid gap-6">
        {/* Total */}
        <div className="glass-card p-6 sm:p-8 text-center">
          <div className="flex items-center justify-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
            <Database className="h-3.5 w-3.5" /> Total checks completed
          </div>
          <p className="mt-3 font-display text-5xl font-bold gradient-text sm:text-6xl">
            {stats.totalChecks.toLocaleString()}
          </p>
        </div>

        {/* Breakdown */}
        <div className="grid gap-4 sm:grid-cols-3">
          {cards.map((c) => (
            <div key={c.label} className="glass-card p-6">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
                <c.icon className="h-4 w-4" style={{ color: c.color }} /> {c.label}
              </div>
              <p className="mt-2 font-display text-3xl font-bold" style={{ color: c.color }}>
                {c.value.toLocaleString()}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {stats.totalChecks > 0
                  ? `${((c.value / stats.totalChecks) * 100).toFixed(1)}% of all checks`
                  : "No checks yet"}
              </p>
              {/* Share bar */}
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: stats.totalChecks > 0 ? `${(c.value / stats.totalChecks) * 100}%` : "0%",
                    background: c.color,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Privacy note */}
        <div className="rounded-lg border border-[var(--neon)]/30 bg-[var(--neon)]/5 p-4 text-sm">
          <p className="font-semibold text-[var(--neon)]">🔒 What is stored</p>
          <p className="mt-1 text-muted-foreground">
            Only the check time, password length and strength category (Weak / Medium / Strong). No
            password characters are ever saved — analysis happens entirely in your browser.
          </p>
        </div>

        <div className="text-center">
          <Link to="/checker" className="btn-neon inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm">
            Run a password check →
          </Link>
        </div>
      </div>
    </div>
  );
}
