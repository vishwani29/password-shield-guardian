import { Link } from "@tanstack/react-router";
import { Shield, Github, Twitter, Linkedin, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border glass-panel">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-[var(--neon)] to-[var(--cyan-accent)]">
                <Shield className="h-5 w-5 text-background" strokeWidth={2.5} />
              </div>
              <span className="font-display text-lg font-bold gradient-text">SecurePass</span>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Analyze your password strength, learn cybersecurity best practices and protect your digital identity — entirely in your browser.
            </p>
            <div className="mt-5 flex gap-3">
              {[Github, Twitter, Linkedin, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid h-9 w-9 place-items-center rounded-md border border-border text-muted-foreground transition-all hover:border-[var(--neon)] hover:text-[var(--neon)]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider">Quick Links</h4>
            <ul className="mt-4 space-y-2 text-sm">
              {[
                { to: "/", label: "Home" },
                { to: "/checker", label: "Password Checker" },
                { to: "/generator", label: "Password Generator" },
                { to: "/features", label: "Features" },
                { to: "/about", label: "About" },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-muted-foreground transition-colors hover:text-[var(--neon)]">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider">Resources</h4>
            <ul className="mt-4 space-y-2 text-sm">
              {[
                { to: "/security-tips", label: "Security Tips" },
                { to: "/faq", label: "FAQ" },
                { to: "/contact", label: "Contact" },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-muted-foreground transition-colors hover:text-[var(--neon)]">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider">Contact</h4>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--neon)]" />
                <span>Ahmedabad, Gujarat, India</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[var(--neon)]" />
                <span>contact@securepass.dev</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[var(--neon)]" />
                <span>+91 00000 00000</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} SecurePass. Built by Vishwani Patel — Internship Project.</p>
          <p className="font-mono">Privacy-first · No data leaves your browser</p>
        </div>
      </div>
    </footer>
  );
}
