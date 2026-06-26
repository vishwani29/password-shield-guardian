import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MapPin, Phone, Send, CheckCircle2, Github, Twitter, Linkedin, MessageSquare } from "lucide-react";
import { PageHeader } from "./checker";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — SecurePass" },
      { name: "description", content: "Get in touch with the SecurePass team. Questions, feedback or collaboration." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Contact"
        title="Get In Touch"
        subtitle="Have a question, feedback or collaboration idea? Drop us a message — we'd love to hear from you."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        {/* Info */}
        <div className="space-y-4">
          {[
            { icon: MapPin, t: "Location", d: "Ahmedabad, Gujarat, India" },
            { icon: Mail, t: "Email", d: "contact@securepass.dev" },
            { icon: Phone, t: "Phone", d: "+91 00000 00000" },
            { icon: MessageSquare, t: "Response Time", d: "Within 24 hours, Mon–Fri" },
          ].map((c, i) => (
            <div key={i} className="glass-card flex items-start gap-4 p-5">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-[var(--neon)]/20 to-[var(--cyan-accent)]/10 text-[var(--neon)]">
                <c.icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="font-display text-sm font-semibold">{c.t}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">{c.d}</p>
              </div>
            </div>
          ))}

          <div className="glass-card p-5">
            <p className="font-display text-sm font-semibold">Follow Us</p>
            <div className="mt-3 flex gap-3">
              {[Github, Twitter, Linkedin, Mail].map((Icon, i) => (
                <a key={i} href="#" className="grid h-10 w-10 place-items-center rounded-md border border-border text-muted-foreground transition-all hover:border-[var(--neon)] hover:text-[var(--neon)]">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Map placeholder */}
          <div className="glass-card overflow-hidden">
            <div className="relative aspect-[4/3] w-full grid-bg">
              <div className="absolute inset-0 grid place-items-center">
                <div className="text-center">
                  <MapPin className="mx-auto h-10 w-10 text-[var(--neon)] animate-float" />
                  <p className="mt-2 font-display text-sm font-semibold">Ahmedabad, Gujarat</p>
                  <p className="mt-1 text-xs text-muted-foreground">Map placeholder</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={submit} className="glass-card p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold">Send us a message</h2>
          <p className="mt-1 text-sm text-muted-foreground">Fill out the form and we'll get back to you shortly.</p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Field label="Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
            <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} required />
          </div>
          <div className="mt-4">
            <Field label="Subject" value={form.subject} onChange={(v) => setForm({ ...form, subject: v })} required />
          </div>
          <div className="mt-4">
            <label className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Message</label>
            <textarea
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              rows={6}
              className="mt-2 w-full rounded-lg border border-border bg-background/40 px-4 py-3 text-sm outline-none transition-all focus:border-[var(--neon)] focus:shadow-[var(--shadow-neon)]"
              placeholder="Tell us how we can help..."
            />
          </div>
          <button type="submit" className="btn-neon mt-6 inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm">
            <Send className="h-4 w-4" /> Submit Message
          </button>

          {sent && (
            <div className="mt-5 flex items-center gap-3 rounded-lg border border-[var(--neon)]/40 bg-[var(--neon)]/10 px-4 py-3 text-sm text-[var(--neon)]">
              <CheckCircle2 className="h-5 w-5" />
              Thanks! Your message has been received.
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

function Field({
  label, value, onChange, type = "text", required,
}: { label: string; value: string; onChange: (v: string) => void; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{label}</label>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-lg border border-border bg-background/40 px-4 py-3 text-sm outline-none transition-all focus:border-[var(--neon)] focus:shadow-[var(--shadow-neon)]"
      />
    </div>
  );
}
