import { createFileRoute } from "@tanstack/react-router";
import { ShieldAlert, Bug, BookOpen, Repeat, Fish, UserCheck, KeySquare, Smartphone, Fingerprint, Globe, ShieldCheck, AlertOctagon } from "lucide-react";
import { PageHeader } from "./checker";

export const Route = createFileRoute("/security-tips")({
  head: () => ({
    meta: [
      { title: "Security Tips — SecurePass" },
      { name: "description", content: "Learn about password attacks, MFA, passkeys, password managers and cybersecurity best practices." },
    ],
  }),
  component: SecurityTips,
});

const TIPS = [
  { icon: ShieldAlert, t: "Why Password Security Matters", d: "Your password is the front door to every account you own. A single weak password can lead to identity theft, financial loss and reputational damage. Treat passwords as keys to a vault — never share them, reuse them or write them down insecurely." },
  { icon: AlertOctagon, t: "Common Password Mistakes", d: "Using short passwords, dictionary words, personal information (birthdays, names), keyboard patterns (qwerty, 123456) or reusing the same password across sites are the most common — and most exploited — mistakes." },
  { icon: Bug, t: "Brute Force Attack", d: "Attackers automate billions of guesses per second using GPUs. An 8-character lowercase password falls in seconds. Defense: increase length and character diversity — entropy scales exponentially." },
  { icon: BookOpen, t: "Dictionary Attack", d: "Instead of every combination, attackers try huge lists of leaked and common passwords first. Avoid anything that resembles a real word, even with leet-speak substitutions (p@ssw0rd is in every dictionary)." },
  { icon: Repeat, t: "Credential Stuffing", d: "When one site is breached, attackers replay the leaked email/password pairs on hundreds of other sites. The only defense is using a unique password per account." },
  { icon: Fish, t: "Phishing Attacks", d: "Fake login pages trick you into typing your password. Always verify the URL, look for HTTPS, and use a password manager — it refuses to autofill on the wrong domain." },
  { icon: UserCheck, t: "Social Engineering", d: "Attackers manipulate humans, not systems. Be suspicious of urgent messages, unexpected attachments and anyone asking for credentials, even people who appear to be IT staff." },
  { icon: KeySquare, t: "Password Managers", d: "Use a reputable password manager (Bitwarden, 1Password, KeePassXC). It generates and remembers unique strong passwords so you only need to remember one master password." },
  { icon: Smartphone, t: "Multi-Factor Authentication (MFA)", d: "Add a second factor — preferably an authenticator app or hardware key (YubiKey). SMS is better than nothing but vulnerable to SIM-swap attacks." },
  { icon: Fingerprint, t: "Passkeys", d: "The modern successor to passwords. Passkeys are phishing-resistant, unique per site, and use biometrics on your device. Enable them anywhere they're offered." },
  { icon: Globe, t: "Safe Browsing Tips", d: "Keep your browser & OS updated, install an ad-blocker, avoid public Wi-Fi for sensitive tasks (or use a trusted VPN), and never install software from untrusted sources." },
  { icon: ShieldCheck, t: "Cybersecurity Best Practices", d: "Enable automatic updates, back up important data, lock devices with strong PINs, review account activity regularly, and freeze your credit if you're not actively applying for loans." },
];

function SecurityTips() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Knowledge Base"
        title="Cybersecurity Tips & Guides"
        subtitle="Understanding the threats is the first step to defending against them. A practical guide to password security and modern cyber defense."
      />

      <div className="mt-12 space-y-6">
        {TIPS.map((t, i) => (
          <article key={i} className="glass-card grid gap-6 p-6 sm:p-8 md:grid-cols-[auto_1fr]">
            <div className="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[var(--neon)]/20 to-[var(--cyan-accent)]/10 text-[var(--neon)]">
              <t.icon className="h-7 w-7" />
            </div>
            <div className="min-w-0">
              <p className="font-mono text-xs uppercase tracking-widest text-[var(--cyan-accent)]">Chapter {String(i + 1).padStart(2, "0")}</p>
              <h2 className="mt-1 font-display text-2xl font-bold">{t.t}</h2>
              <p className="mt-3 text-muted-foreground">{t.d}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
