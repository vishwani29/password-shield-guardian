import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Eye, EyeOff, Copy, Trash2, KeyRound, Check, ShieldCheck, Hash, Clock, Lock } from "lucide-react";
import { toast } from "sonner";
import { analyzePassword, generatePassword } from "../lib/password";
import { supabase } from "@/integrations/supabase/client";
import { strengthCategory } from "../lib/stats.functions";

export const Route = createFileRoute("/checker")({
  head: () => ({
    meta: [
      { title: "Password Checker — SecurePass" },
      { name: "description", content: "Real-time password strength analyzer with entropy, crack-time and live suggestions. 100% client-side." },
    ],
  }),
  component: Checker,
});

const HISTORY_KEY = "securepass:history";

function Checker() {
  const [pw, setPw] = useState("");
  const [show, setShow] = useState(false);
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState<{ masked: string; score: number; at: number }[]>([]);

  const analysis = useMemo(() => analyzePassword(pw), [pw]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      if (raw) setHistory(JSON.parse(raw));
    } catch {}
  }, []);

  useEffect(() => {
    if (pw.length < 4) return;
    const t = setTimeout(() => {
      const entry = { masked: pw[0] + "•".repeat(Math.max(pw.length - 2, 0)) + (pw.length > 1 ? pw[pw.length - 1] : ""), score: analysis.score, at: Date.now() };
      setHistory((prev) => {
        const next = [entry, ...prev].slice(0, 10);
        try { localStorage.setItem(HISTORY_KEY, JSON.stringify(next)); } catch {}
        return next;
      });

      // Record anonymous statistics — only length + strength category, never the password.
      const category = strengthCategory(analysis.score);
      supabase
        .from("password_check_stats")
        .insert({ password_length: pw.length, strength_category: category })
        .then(({ error }) => {
          if (error) {
            console.error("Failed to save check statistics:", error.message);
            toast.error("Couldn't save the anonymous check statistic", {
              description: "Your password analysis still works — only the anonymous stat wasn't recorded.",
            });
          }
        });
    }, 1200);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pw]);

  const copy = async () => {
    if (!pw) return;
    await navigator.clipboard.writeText(pw);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const clearHistory = () => {
    setHistory([]);
    try { localStorage.removeItem(HISTORY_KEY); } catch {}
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Analyzer"
        title="Password Strength Checker"
        subtitle="Type a password to see its score, entropy and estimated crack time — instantly and privately."
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 glass-card p-6 sm:p-8">
          <label className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Your password</label>
          <div className="mt-3 flex items-center gap-2 rounded-lg border border-border bg-background/40 px-3 focus-within:border-[var(--neon)] focus-within:shadow-[var(--shadow-neon)] transition-all">
            <Lock className="h-4 w-4 text-muted-foreground" />
            <input
              type={show ? "text" : "password"}
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              placeholder="Enter a password to analyze..."
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              className="flex-1 bg-transparent py-4 font-mono text-base outline-none placeholder:text-muted-foreground"
            />
            <button onClick={() => setShow(!show)} className="rounded p-2 text-muted-foreground hover:text-[var(--neon)]" aria-label="Toggle visibility">
              {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
            <button onClick={copy} disabled={!pw} className="rounded p-2 text-muted-foreground hover:text-[var(--neon)] disabled:opacity-30" aria-label="Copy">
              {copied ? <Check className="h-4 w-4 text-[var(--neon)]" /> : <Copy className="h-4 w-4" />}
            </button>
          </div>

          {/* Meter */}
          <div className="mt-6">
            <div className="flex items-center justify-between text-sm">
              <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Strength</span>
              <span className="font-display font-bold" style={{ color: analysis.color }}>
                {pw ? analysis.strength : "—"} · {analysis.score}/100
              </span>
            </div>
            <div className="mt-2 h-3 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full transition-all duration-500 ease-out"
                style={{ width: `${analysis.score}%`, background: `linear-gradient(90deg, ${analysis.color}, var(--cyan-accent))` }}
              />
            </div>
          </div>

          {/* Stats */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <Stat icon={Hash} label="Length" value={analysis.length.toString()} />
            <Stat icon={ShieldCheck} label="Entropy" value={`${analysis.entropy.toFixed(1)} bits`} />
            <Stat icon={Clock} label="Crack time" value={analysis.crackTime} className="col-span-2 sm:col-span-1" />
          </div>

          {/* Character analysis */}
          <div className="mt-6">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Character analysis</p>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                { ok: analysis.hasUpper, l: "Uppercase" },
                { ok: analysis.hasLower, l: "Lowercase" },
                { ok: analysis.hasNumber, l: "Numbers" },
                { ok: analysis.hasSymbol, l: "Symbols" },
              ].map((c) => (
                <div key={c.l} className={`flex items-center gap-2 rounded-md border px-3 py-2 text-sm transition-colors ${
                  c.ok ? "border-[var(--neon)]/40 bg-[var(--neon)]/5 text-[var(--neon)]" : "border-border text-muted-foreground"
                }`}>
                  {c.ok ? <Check className="h-4 w-4" /> : <span className="h-2 w-2 rounded-full bg-current opacity-40" />}
                  {c.l}
                </div>
              ))}
            </div>
          </div>

          {/* Suggestions */}
          {pw && analysis.suggestions.length > 0 && (
            <div className="mt-6 rounded-lg border border-[var(--cyan-accent)]/30 bg-[var(--cyan-accent)]/5 p-4">
              <p className="font-mono text-xs uppercase tracking-widest text-[var(--cyan-accent)]">Live suggestions</p>
              <ul className="mt-2 space-y-1.5 text-sm">
                {analysis.suggestions.map((s, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--cyan-accent)]" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Actions */}
          <div className="mt-6 flex flex-wrap gap-2">
            <button
              onClick={() => setPw(generatePassword({ length: 16, upper: true, lower: true, numbers: true, symbols: true, excludeSimilar: false }))}
              className="btn-neon inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm"
            >
              <KeyRound className="h-4 w-4" /> Generate Strong Password
            </button>
            <button onClick={() => setPw("")} className="btn-outline-neon inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold">
              <Trash2 className="h-4 w-4" /> Clear
            </button>
            <Link to="/generator" className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground">
              Advanced Generator →
            </Link>
          </div>
        </div>

        {/* History */}
        <aside className="glass-card p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-semibold">Recent Checks</h3>
            {history.length > 0 && (
              <button onClick={clearHistory} className="text-xs text-muted-foreground hover:text-[var(--danger)]">Clear</button>
            )}
          </div>
          <p className="mt-1 text-xs text-muted-foreground">Stored in your browser only.</p>
          <div className="mt-4 space-y-2">
            {history.length === 0 && (
              <p className="rounded-md border border-dashed border-border px-3 py-6 text-center text-xs text-muted-foreground">No history yet</p>
            )}
            {history.map((h, i) => (
              <div key={i} className="rounded-md border border-border bg-background/30 p-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-mono">{h.masked}</span>
                  <span className="font-bold" style={{ color: h.score >= 65 ? "var(--neon)" : h.score >= 45 ? "var(--warning)" : "var(--danger)" }}>
                    {h.score}
                  </span>
                </div>
                <p className="mt-1 text-muted-foreground">{new Date(h.at).toLocaleString()}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-md border border-[var(--neon)]/30 bg-[var(--neon)]/5 p-3 text-xs">
            <p className="font-semibold text-[var(--neon)]">🔒 Privacy guaranteed</p>
            <p className="mt-1 text-muted-foreground">No password is ever sent to any server. All analysis runs in your browser.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Stat({ icon: Icon, label, value, className = "" }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string; className?: string }) {
  return (
    <div className={`rounded-lg border border-border bg-background/30 p-4 ${className}`}>
      <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
        <Icon className="h-3.5 w-3.5" /> {label}
      </div>
      <p className="mt-1.5 font-display text-lg font-bold">{value}</p>
    </div>
  );
}

export function PageHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  return (
    <div className="text-center">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--neon)]">{eyebrow}</p>
      <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl lg:text-5xl">{title}</h1>
      <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">{subtitle}</p>
    </div>
  );
}
