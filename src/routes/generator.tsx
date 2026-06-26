import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Copy, RefreshCw, Check, KeyRound } from "lucide-react";
import { analyzePassword, generatePassword, type GenOpts } from "../lib/password";
import { PageHeader } from "./checker";

export const Route = createFileRoute("/generator")({
  head: () => ({
    meta: [
      { title: "Password Generator — SecurePass" },
      { name: "description", content: "Generate cryptographically secure passwords with customizable length and character sets." },
    ],
  }),
  component: Generator,
});

function Generator() {
  const [opts, setOpts] = useState<GenOpts>({
    length: 16, upper: true, lower: true, numbers: true, symbols: true, excludeSimilar: false,
  });
  const [pw, setPw] = useState("");
  const [copied, setCopied] = useState(false);

  const regen = () => setPw(generatePassword(opts));

  useEffect(() => { regen(); /* eslint-disable-next-line */ }, [opts]);

  const analysis = useMemo(() => analyzePassword(pw), [pw]);

  const copy = async () => {
    if (!pw) return;
    await navigator.clipboard.writeText(pw);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Generator"
        title="Cryptographic Password Generator"
        subtitle="Create strong, random passwords using your browser's secure crypto API. Customize length and character sets to fit any policy."
      />

      <div className="mt-10 glass-card p-6 sm:p-8">
        {/* Output */}
        <div className="rounded-lg border border-border bg-background/40 p-4">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Generated password</p>
          <div className="mt-2 flex items-center gap-2">
            <div className="flex-1 overflow-x-auto break-all rounded-md bg-background/40 px-3 py-3 font-mono text-base sm:text-lg" style={{ color: analysis.color }}>
              {pw || "—"}
            </div>
            <button onClick={copy} className="grid h-10 w-10 place-items-center rounded-md border border-border hover:border-[var(--neon)] hover:text-[var(--neon)]" aria-label="Copy">
              {copied ? <Check className="h-4 w-4 text-[var(--neon)]" /> : <Copy className="h-4 w-4" />}
            </button>
            <button onClick={regen} className="grid h-10 w-10 place-items-center rounded-md btn-neon" aria-label="Regenerate">
              <RefreshCw className="h-4 w-4" />
            </button>
          </div>

          {/* Strength */}
          <div className="mt-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono uppercase tracking-widest text-muted-foreground">Strength</span>
              <span className="font-bold" style={{ color: analysis.color }}>{analysis.strength} · {analysis.score}/100</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full transition-all duration-500"
                style={{ width: `${analysis.score}%`, background: `linear-gradient(90deg, ${analysis.color}, var(--cyan-accent))` }}
              />
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              {analysis.entropy.toFixed(1)} bits of entropy · crack time: {analysis.crackTime}
            </p>
          </div>
        </div>

        {/* Options */}
        <div className="mt-8 space-y-6">
          <div>
            <div className="flex items-center justify-between">
              <label className="font-display text-sm font-semibold">Password Length</label>
              <span className="font-mono text-lg font-bold text-[var(--neon)]">{opts.length}</span>
            </div>
            <input
              type="range"
              min={8}
              max={50}
              value={opts.length}
              onChange={(e) => setOpts({ ...opts, length: Number(e.target.value) })}
              className="mt-3 w-full accent-[var(--neon)]"
            />
            <div className="mt-1 flex justify-between text-xs text-muted-foreground">
              <span>8</span><span>50</span>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { k: "upper", l: "Uppercase (A–Z)" },
              { k: "lower", l: "Lowercase (a–z)" },
              { k: "numbers", l: "Numbers (0–9)" },
              { k: "symbols", l: "Symbols (!@#$…)" },
              { k: "excludeSimilar", l: "Exclude similar (i, l, 1, L, o, 0, O)" },
            ].map((o) => (
              <label key={o.k} className="flex cursor-pointer items-center justify-between rounded-lg border border-border bg-background/30 px-4 py-3 transition-colors hover:border-[var(--neon)]/40">
                <span className="text-sm">{o.l}</span>
                <input
                  type="checkbox"
                  checked={opts[o.k as keyof GenOpts] as boolean}
                  onChange={(e) => setOpts({ ...opts, [o.k]: e.target.checked })}
                  className="h-4 w-4 accent-[var(--neon)]"
                />
              </label>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            <button onClick={regen} className="btn-neon inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm">
              <KeyRound className="h-4 w-4" /> Generate
            </button>
            <button onClick={regen} className="btn-outline-neon inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold">
              <RefreshCw className="h-4 w-4" /> Regenerate
            </button>
            <button onClick={copy} className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 text-sm font-semibold hover:border-[var(--neon)] hover:text-[var(--neon)]">
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />} Copy
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
