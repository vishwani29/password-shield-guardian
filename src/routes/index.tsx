import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Shield, Zap, Lock, Eye, Activity, Cpu, KeyRound, Sparkles, ArrowRight,
  CheckCircle2, AlertTriangle, TrendingUp, Users, Globe, Clock, Star, ChevronDown,
} from "lucide-react";
import { ParticleBackground } from "../components/ParticleBackground";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SecurePass — Protect Your Digital Identity" },
      { name: "description", content: "Real-time password strength analyzer & generator. Discover security weaknesses and stay protected from cyber attacks." },
      { property: "og:title", content: "SecurePass — Protect Your Digital Identity" },
      { property: "og:description", content: "Real-time password strength analyzer & generator." },
    ],
  }),
  component: Home,
});

const typedWords = ["Cyber Attacks.", "Brute Force.", "Phishing.", "Data Breaches."];

function TypingHeadline() {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);

  useEffect(() => {
    const current = typedWords[i % typedWords.length];
    const timeout = setTimeout(() => {
      if (!del) {
        setText(current.slice(0, text.length + 1));
        if (text.length + 1 === current.length) setTimeout(() => setDel(true), 1400);
      } else {
        setText(current.slice(0, text.length - 1));
        if (text.length - 1 === 0) {
          setDel(false);
          setI(i + 1);
        }
      }
    }, del ? 40 : 80);
    return () => clearTimeout(timeout);
  }, [text, del, i]);

  return (
    <span className="gradient-text">
      {text}
      <span className="animate-blink text-[var(--neon)]">|</span>
    </span>
  );
}

function Counter({ end, suffix = "", duration = 2000 }: { end: number; suffix?: string; duration?: number }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start: number | null = null;
    const step = (ts: number) => {
      if (start === null) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      setVal(Math.floor(p * end));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [end, duration]);
  return <>{val.toLocaleString()}{suffix}</>;
}

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden grid-bg">
        <div className="absolute inset-0">
          <ParticleBackground />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background pointer-events-none" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center lg:py-28 lg:px-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--neon)]/30 bg-[var(--neon)]/5 px-3 py-1 text-xs font-mono uppercase tracking-widest text-[var(--neon)]">
              <Sparkles className="h-3.5 w-3.5" /> 100% client-side · No tracking
            </div>
            <h1 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Protect Your Digital Identity from{" "}
              <TypingHeadline />
            </h1>
            <p className="mt-6 max-w-xl text-base text-muted-foreground sm:text-lg">
              Analyze your password instantly, discover security weaknesses, and generate powerful
              passwords to stay protected against today's most dangerous cyber threats.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/checker" className="btn-neon inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm">
                <Shield className="h-4 w-4" /> Check Password
              </Link>
              <Link to="/generator" className="btn-outline-neon inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold">
                <KeyRound className="h-4 w-4" /> Generate Password
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-6 text-xs text-muted-foreground">
              {[
                { icon: Lock, label: "Zero data transmitted" },
                { icon: Activity, label: "Real-time analysis" },
                { icon: Cpu, label: "Cryptographically secure" },
              ].map((f, i) => (
                <div key={i} className="flex items-center gap-2">
                  <f.icon className="h-4 w-4 text-[var(--neon)]" /> {f.label}
                </div>
              ))}
            </div>
          </div>

          <HeroShield />
        </div>
      </section>

      {/* WHY STRONG PASSWORDS */}
      <Section title="Why Strong Passwords Matter" eyebrow="The Reality">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { icon: AlertTriangle, t: "81% of breaches", d: "involve weak or stolen passwords according to Verizon's data breach report." },
            { icon: TrendingUp, t: "23M users", d: "still use '123456'. Attackers try these first in every brute-force attempt." },
            { icon: Clock, t: "Cracked in seconds", d: "An 8-character lowercase password is broken instantly on modern hardware." },
          ].map((s, i) => (
            <div key={i} className="glass-card group p-6 transition-transform hover:-translate-y-1">
              <div className="grid h-12 w-12 place-items-center rounded-lg bg-gradient-to-br from-[var(--neon)]/20 to-[var(--cyan-accent)]/10 text-[var(--neon)]">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* FEATURES */}
      <Section title="Website Features" eyebrow="What's Inside">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: Activity, t: "Real-time Analysis", d: "Score, entropy and crack time as you type." },
            { icon: Zap, t: "Strength Meter", d: "Animated 0–100 indicator with Weak/Medium/Strong." },
            { icon: KeyRound, t: "Password Generator", d: "Cryptographically random passwords up to 50 chars." },
            { icon: Clock, t: "Crack Time Estimation", d: "See how long your password resists offline attacks." },
            { icon: Eye, t: "Privacy First", d: "Nothing leaves your browser — ever." },
            { icon: Cpu, t: "Modern Performance", d: "Built on React 19 + Vite for instant feedback." },
          ].map((f, i) => (
            <div key={i} className="glass-card p-6 transition-all hover:border-[var(--neon)]/40 hover:shadow-[var(--shadow-neon)]">
              <f.icon className="h-7 w-7 text-[var(--neon)]" />
              <h3 className="mt-4 font-display text-base font-semibold">{f.t}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{f.d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* STATS */}
      <Section title="Cybersecurity Statistics" eyebrow="By the Numbers">
        <div className="glass-card grid gap-8 p-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { v: 4100000000, s: "+", l: "Records exposed in 2024" },
            { v: 30, s: "K+", l: "Cyberattacks daily worldwide" },
            { v: 81, s: "%", l: "Breaches use weak passwords" },
            { v: 4, s: "M", l: "Avg. cost of a breach (USD)" },
          ].map((s, i) => (
            <div key={i} className="text-center">
              <div className="font-display text-3xl font-bold gradient-text sm:text-4xl">
                <Counter end={s.v > 1000 ? Math.min(s.v / 1000000, 4100) : s.v} suffix={s.v > 1000 ? "M" + s.s : s.s} />
              </div>
              <p className="mt-2 text-xs uppercase tracking-wider text-muted-foreground">{s.l}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* HOW IT WORKS */}
      <Section title="How the Password Checker Works" eyebrow="Under the Hood">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { n: "01", t: "Type your password", d: "Input is processed locally — never sent over the network." },
            { n: "02", t: "Analyse character sets, entropy & patterns", d: "We compute Shannon entropy from the charset you use." },
            { n: "03", t: "Receive score, crack time & live tips", d: "Instant feedback with actionable improvement suggestions." },
          ].map((s, i) => (
            <div key={i} className="glass-card relative p-6">
              <div className="font-mono text-5xl font-bold text-[var(--neon)]/20">{s.n}</div>
              <h3 className="mt-2 font-display text-lg font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* TIPS */}
      <Section title="Password Security Tips" eyebrow="Quick Wins">
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            "Use at least 12 characters — 16+ is excellent.",
            "Mix uppercase, lowercase, numbers and symbols.",
            "Never reuse the same password across accounts.",
            "Enable Multi-Factor Authentication wherever possible.",
            "Use a reputable password manager.",
            "Avoid personal info, dictionary words and keyboard patterns.",
          ].map((t, i) => (
            <div key={i} className="glass-card flex items-start gap-3 p-4">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--neon)]" />
              <p className="text-sm">{t}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* TESTIMONIALS */}
      <Section title="What Users Say" eyebrow="Testimonials">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { n: "Aarav S.", r: "Security Analyst", q: "Finally a checker that explains entropy clearly — bookmarked." },
            { n: "Priya M.", r: "Computer Science Student", q: "Beautiful UI and the live suggestions actually taught me something." },
            { n: "Rahul K.", r: "DevOps Engineer", q: "Love that it's fully client-side. Recommending to my team." },
          ].map((t, i) => (
            <div key={i} className="glass-card p-6">
              <div className="flex gap-0.5 text-[var(--warning)]">
                {Array.from({ length: 5 }).map((_, j) => <Star key={j} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="mt-4 text-sm text-muted-foreground">"{t.q}"</p>
              <div className="mt-4 flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-[var(--neon)] to-[var(--cyan-accent)] font-bold text-background">
                  {t.n[0]}
                </div>
                <div>
                  <p className="text-sm font-semibold">{t.n}</p>
                  <p className="text-xs text-muted-foreground">{t.r}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ preview */}
      <Section title="Frequently Asked Questions" eyebrow="FAQ">
        <div className="mx-auto max-w-3xl space-y-3">
          {[
            { q: "Is my password stored anywhere?", a: "No. All analysis happens locally in your browser. We never send your password over the network." },
            { q: "What makes a password strong?", a: "Length (12+ chars), unpredictability, and a mix of character classes. Avoid dictionary words and reuse." },
            { q: "What is password entropy?", a: "A measure of randomness in bits. Higher entropy = exponentially harder to brute-force." },
          ].map((f, i) => (
            <details key={i} className="glass-card group p-5 [&_summary]:cursor-pointer">
              <summary className="flex items-center justify-between font-display text-base font-semibold">
                {f.q}
                <ChevronDown className="h-5 w-5 text-[var(--neon)] transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
            </details>
          ))}
          <div className="pt-2 text-center">
            <Link to="/faq" className="inline-flex items-center gap-1 text-sm text-[var(--neon)] hover:underline">
              View all FAQs <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <section className="relative mx-auto my-20 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="glass-card relative overflow-hidden p-10 text-center sm:p-16">
          <div className="absolute inset-0 grid-bg opacity-40" />
          <div className="relative">
            <Users className="mx-auto h-10 w-10 text-[var(--neon)]" />
            <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
              Ready to <span className="gradient-text">secure your accounts</span>?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Run a free, private password check now — no signup, no tracking, no transmission.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link to="/checker" className="btn-neon inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm">
                Start Checking <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/security-tips" className="btn-outline-neon inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold">
                <Globe className="h-4 w-4" /> Learn Security
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Section({ title, eyebrow, children }: { title: string; eyebrow: string; children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--neon)]">{eyebrow}</p>
        <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function HeroShield() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md animate-float">
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[var(--neon)]/20 to-[var(--cyan-accent)]/10 blur-3xl" />
      <div className="relative grid h-full w-full place-items-center">
        <svg viewBox="0 0 200 200" className="h-full w-full">
          <defs>
            <linearGradient id="g1" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="oklch(0.86 0.24 145)" />
              <stop offset="100%" stopColor="oklch(0.78 0.18 200)" />
            </linearGradient>
          </defs>
          <circle cx="100" cy="100" r="92" fill="none" stroke="url(#g1)" strokeWidth="0.6" opacity="0.4" />
          <circle cx="100" cy="100" r="78" fill="none" stroke="url(#g1)" strokeWidth="0.4" strokeDasharray="2 4" opacity="0.5" />
          <circle cx="100" cy="100" r="60" fill="none" stroke="url(#g1)" strokeWidth="0.4" opacity="0.6" />
          <path
            d="M100 40 L145 60 L145 105 C145 130 125 150 100 160 C75 150 55 130 55 105 L55 60 Z"
            fill="url(#g1)"
            opacity="0.15"
            stroke="url(#g1)"
            strokeWidth="1.5"
          />
          <path
            d="M82 100 L95 113 L120 88"
            fill="none"
            stroke="url(#g1)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
