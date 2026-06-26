import { createFileRoute } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { PageHeader } from "./checker";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — SecurePass" },
      { name: "description", content: "Frequently asked questions about password security, MFA, password managers and the SecurePass app." },
    ],
  }),
  component: FAQ,
});

const FAQS = [
  { q: "What is a strong password?", a: "A strong password is at least 12 characters long, combines uppercase, lowercase, numbers and symbols, and is not based on dictionary words, personal information or keyboard patterns. The longer and more random, the better." },
  { q: "Why should passwords be unique?", a: "When one site is breached, attackers replay the leaked credentials on hundreds of other sites (credential stuffing). A unique password per account ensures one breach can't cascade across your digital life." },
  { q: "What is password entropy?", a: "Entropy measures unpredictability in bits. Each additional bit doubles the work an attacker must do. 60+ bits is decent, 80+ is strong, 100+ is excellent for long-term resistance against offline brute-force attacks." },
  { q: "How does the strength checker work?", a: "It analyses your password's length, character classes and patterns to compute a score (0–100), Shannon entropy and an estimated crack time. Everything happens locally in your browser." },
  { q: "Is my password stored?", a: "No. SecurePass never sends your password to any server. A short masked history of recent checks is stored only in your browser's local storage, and you can clear it at any time." },
  { q: "What is MFA?", a: "Multi-Factor Authentication adds a second verification step (an authenticator app code, hardware key or biometric) so a stolen password alone isn't enough to access your account." },
  { q: "What is a password manager?", a: "An encrypted vault (e.g. Bitwarden, 1Password, KeePassXC) that generates, stores and autofills unique strong passwords. You only need to remember one master password." },
  { q: "How often should I change my password?", a: "Modern guidance (NIST) says: only change a password if you suspect it's been compromised. Frequent forced changes lead to weaker, predictable passwords. Use unique, strong passwords + MFA instead." },
];

function FAQ() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Help"
        title="Frequently Asked Questions"
        subtitle="Answers to common questions about password security and how SecurePass works."
      />

      <div className="mt-10 space-y-3">
        {FAQS.map((f, i) => (
          <details key={i} className="glass-card group p-5 [&_summary]:cursor-pointer" {...(i === 0 && { open: true })}>
            <summary className="flex items-center justify-between gap-4 font-display text-base font-semibold sm:text-lg">
              <span className="flex items-start gap-3">
                <span className="font-mono text-xs text-[var(--neon)]">{String(i + 1).padStart(2, "0")}</span>
                {f.q}
              </span>
              <ChevronDown className="h-5 w-5 shrink-0 text-[var(--neon)] transition-transform group-open:rotate-180" />
            </summary>
            <p className="mt-3 pl-8 text-sm text-muted-foreground">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
