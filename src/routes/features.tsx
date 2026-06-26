import { createFileRoute } from "@tanstack/react-router";
import {
  Activity, Gauge, KeyRound, Clock, Calculator, Lightbulb, Copy, Smartphone, Zap, Database, ShieldCheck, GraduationCap,
} from "lucide-react";
import { PageHeader } from "./checker";

export const Route = createFileRoute("/features")({
  head: () => ({
    meta: [
      { title: "Features — SecurePass" },
      { name: "description", content: "Everything inside SecurePass: real-time analysis, generator, entropy, crack-time, privacy and more." },
    ],
  }),
  component: Features,
});

const FEATURES = [
  { icon: Activity, t: "Real-time Password Analysis", d: "Every keystroke updates the score, entropy and crack-time estimate instantly." },
  { icon: Gauge, t: "Password Strength Meter", d: "Animated 0–100 meter with Weak / Medium / Strong indicators and color cues." },
  { icon: KeyRound, t: "Password Generator", d: "Cryptographically secure generator up to 50 characters with full customization." },
  { icon: Clock, t: "Crack Time Estimation", d: "See how long offline attackers would need to brute-force your password." },
  { icon: Calculator, t: "Entropy Analysis", d: "Shannon entropy in bits — the gold-standard metric for password strength." },
  { icon: Lightbulb, t: "Security Suggestions", d: "Live, contextual tips on how to make the current password stronger." },
  { icon: Copy, t: "Copy Password", d: "One-click clipboard copy with visual confirmation." },
  { icon: Smartphone, t: "Responsive Design", d: "Pixel-perfect on phones, tablets, laptops and ultrawide displays." },
  { icon: Zap, t: "Fast Performance", d: "React 19 + Vite — sub-50ms feedback on every change." },
  { icon: Database, t: "Local Storage", d: "Recent checks stored only in your browser. Clear anytime." },
  { icon: ShieldCheck, t: "Privacy Protection", d: "Zero network calls for password data. We can't see it — nobody can." },
  { icon: GraduationCap, t: "Cybersecurity Education", d: "Built-in guides covering attacks, MFA, passkeys and best practices." },
];

function Features() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Capabilities"
        title="Everything You Need to Stay Secure"
        subtitle="A complete password security toolkit, packaged into one beautiful, private and educational experience."
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f, i) => (
          <div
            key={i}
            className="glass-card group relative overflow-hidden p-6 transition-all hover:-translate-y-1 hover:border-[var(--neon)]/50 hover:shadow-[var(--shadow-neon)]"
          >
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br from-[var(--neon)]/10 to-[var(--cyan-accent)]/5 blur-2xl transition-opacity group-hover:opacity-100" />
            <div className="relative">
              <div className="grid h-12 w-12 place-items-center rounded-lg bg-gradient-to-br from-[var(--neon)]/20 to-[var(--cyan-accent)]/10 text-[var(--neon)]">
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold">{f.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.d}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
