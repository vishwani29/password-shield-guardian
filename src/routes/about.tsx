import { createFileRoute } from "@tanstack/react-router";
import { Target, Rocket, Code2, Database, Sparkles, GraduationCap, Mail, Github, Linkedin } from "lucide-react";
import { PageHeader } from "./checker";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — SecurePass" },
      { name: "description", content: "About SecurePass, the mission, the tech stack and the developer behind the project." },
    ],
  }),
  component: About,
});

const TECH = ["React 19", "TypeScript", "TanStack Start", "Tailwind CSS v4", "Vite", "Lucide Icons", "Local Storage", "Web Crypto API"];

const FEATURES = [
  "Real-time password analysis",
  "Cryptographic password generator",
  "Password entropy calculation",
  "Crack time estimation",
  "Cybersecurity tips & guides",
  "Fully responsive design",
];

function About() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="About"
        title="About SecurePass"
        subtitle="An educational, privacy-first password security toolkit built as an internship project to empower users with knowledge and tools."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <Block icon={Rocket} title="Project Overview">
          SecurePass is a modern web application that helps users evaluate password strength,
          generate strong passwords, and learn about the latest cybersecurity practices.
          Everything runs entirely in your browser — no accounts, no servers, no tracking.
        </Block>
        <Block icon={Target} title="Our Mission">
          To educate users about password security and help them create stronger passwords to
          protect their online accounts. We believe security knowledge should be free,
          accessible and beautifully presented.
        </Block>
      </div>

      <div className="mt-6 glass-card p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <Code2 className="h-6 w-6 text-[var(--neon)]" />
          <h2 className="font-display text-xl font-bold">Technologies Used</h2>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {TECH.map((t) => (
            <span key={t} className="rounded-full border border-[var(--neon)]/30 bg-[var(--neon)]/5 px-4 py-1.5 font-mono text-xs text-[var(--neon)]">
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 glass-card p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <Sparkles className="h-6 w-6 text-[var(--neon)]" />
          <h2 className="font-display text-xl font-bold">Project Features</h2>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {FEATURES.map((f, i) => (
            <div key={i} className="flex items-center gap-2 rounded-md border border-border bg-background/30 px-3 py-2 text-sm">
              <Database className="h-4 w-4 text-[var(--cyan-accent)]" /> {f}
            </div>
          ))}
        </div>
      </div>

      {/* Developer */}
      <div className="mt-10">
        <h2 className="text-center font-display text-2xl font-bold">Meet the Developer</h2>
        <div className="mx-auto mt-6 max-w-2xl">
          <div className="glass-card overflow-hidden">
            <div className="h-24 bg-gradient-to-r from-[var(--neon)]/30 via-[var(--cyan-accent)]/20 to-transparent" />
            <div className="px-6 pb-8 sm:px-8">
              <div className="-mt-12 flex flex-col items-center text-center">
                <div className="grid h-24 w-24 place-items-center rounded-full border-4 border-background bg-gradient-to-br from-[var(--neon)] to-[var(--cyan-accent)] font-display text-3xl font-bold text-background shadow-[var(--shadow-neon)]">
                  VP
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold">Vishwani Patel</h3>
                <p className="mt-1 text-sm text-muted-foreground">B.E. Information Technology Student</p>
                <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-[var(--cyan-accent)]/30 bg-[var(--cyan-accent)]/10 px-3 py-1 text-xs text-[var(--cyan-accent)]">
                  <GraduationCap className="h-3.5 w-3.5" /> Internship Project · Password Strength Checker
                </div>
                <p className="mt-5 max-w-md text-sm text-muted-foreground">
                  Passionate about cybersecurity, web development and creating polished user
                  experiences that make security accessible to everyone.
                </p>
                <div className="mt-5 flex gap-3">
                  {[Mail, Github, Linkedin].map((Icon, i) => (
                    <a key={i} href="#" className="grid h-10 w-10 place-items-center rounded-md border border-border text-muted-foreground transition-all hover:border-[var(--neon)] hover:text-[var(--neon)]">
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Block({ icon: Icon, title, children }: { icon: React.ComponentType<{ className?: string }>; title: string; children: React.ReactNode }) {
  return (
    <div className="glass-card p-6 sm:p-8">
      <div className="flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-[var(--neon)]/20 to-[var(--cyan-accent)]/10 text-[var(--neon)]">
          <Icon className="h-5 w-5" />
        </div>
        <h2 className="font-display text-xl font-bold">{title}</h2>
      </div>
      <p className="mt-4 text-sm text-muted-foreground">{children}</p>
    </div>
  );
}
