import { motion } from "framer-motion";
import { useState } from "react";
import { Section } from "./Section";
import { Mail, Linkedin, Send, CheckCircle2 } from "lucide-react";

export function Contact() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
      setTimeout(() => setSent(false), 3500);
    }, 900);
  };

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title={<>Let's <span className="text-gradient">build something</span></>}
      subtitle="Open to internships, full-time roles, and interesting collaborations."
    >
      <div className="grid lg:grid-cols-[1fr_1.2fr] gap-8">
        <div className="space-y-4">
          {[
            { icon: Mail, label: "Email", value: "mohini.pai@example.com", href: "mailto:mohini.pai@example.com" },
            { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/mohini-pai", href: "#" },
          ].map((c) => (
            <a
              key={c.label}
              href={c.href}
              className="flex items-center gap-4 glass rounded-2xl p-5 glow-hover group"
            >
              <div className="size-12 rounded-xl bg-gradient-primary grid place-items-center group-hover:scale-110 transition">
                <c.icon className="size-5 text-primary-foreground" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground font-mono">{c.label}</div>
                <div className="font-medium">{c.value}</div>
              </div>
            </a>
          ))}
          <div className="glass rounded-2xl p-5 mt-2">
            <div className="text-sm text-muted-foreground">Response time</div>
            <div className="font-semibold">Usually within 24 hours.</div>
          </div>
        </div>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-strong rounded-3xl p-7 space-y-5 relative overflow-hidden"
        >
          <div className="absolute -top-20 -right-20 size-60 rounded-full bg-gradient-primary opacity-20 blur-3xl" />
          <div className="grid sm:grid-cols-2 gap-5 relative">
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Name</label>
              <input
                required
                type="text"
                className="mt-2 w-full bg-secondary/50 border border-border rounded-xl px-4 py-3 outline-none focus:border-primary transition"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Email</label>
              <input
                required
                type="email"
                className="mt-2 w-full bg-secondary/50 border border-border rounded-xl px-4 py-3 outline-none focus:border-primary transition"
                placeholder="you@email.com"
              />
            </div>
          </div>
          <div className="relative">
            <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Message</label>
            <textarea
              required
              rows={5}
              className="mt-2 w-full bg-secondary/50 border border-border rounded-xl px-4 py-3 outline-none focus:border-primary transition resize-none"
              placeholder="Tell me about your project or opportunity..."
            />
          </div>
          <button
            type="submit"
            disabled={loading || sent}
            className="relative w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gradient-primary text-primary-foreground font-semibold glow-hover disabled:opacity-70 overflow-hidden"
          >
            <span className="absolute inset-0 animate-shimmer" />
            {sent ? (
              <><CheckCircle2 className="size-5" /> Message sent!</>
            ) : loading ? (
              "Sending..."
            ) : (
              <>Send message <Send className="size-4" /></>
            )}
          </button>
        </motion.form>
      </div>
    </Section>
  );
}
