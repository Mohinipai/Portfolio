import { motion } from "framer-motion";
import { Section } from "./Section";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Student Management Portal",
    desc: "A full-stack portal for managing student records, attendance, grades and communication with role-based access for admins, faculty, and students.",
    tech: ["Java", "MySQL", "REST APIs", "Spring"],
    accent: "from-[oklch(0.7_0.25_295)] to-[oklch(0.7_0.22_250)]",
    code: "SMP",
  },
  {
    title: "Payments & OTP API Gateway",
    desc: "Backend service that wraps multiple third-party APIs (payment, SMS, OTP) into a unified, retry-safe gateway with audit logging and metrics.",
    tech: ["Python", "MySQL", "REST", "Webhooks"],
    accent: "from-[oklch(0.7_0.22_250)] to-[oklch(0.85_0.18_200)]",
    code: "API",
  },
  {
    title: "AI Productivity Dashboard",
    desc: "A Flutter + AI dashboard concept that summarizes tasks, deadlines and study analytics with an LLM-powered assistant for students.",
    tech: ["Flutter", "Dart", "AI", "REST"],
    accent: "from-[oklch(0.85_0.18_200)] to-[oklch(0.7_0.25_295)]",
    code: "AI",
  },
];

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title={<>Things I've <span className="text-gradient">built</span></>}
      subtitle="A selection of projects that show how I think about backend systems, APIs and product."
    >
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group glass rounded-2xl overflow-hidden glow-hover flex flex-col"
          >
            {/* Mockup preview */}
            <div className={`relative h-44 bg-gradient-to-br ${p.accent} overflow-hidden`}>
              <div className="absolute inset-0 grid-bg opacity-20" />
              <div className="absolute top-3 left-3 flex gap-1.5">
                <span className="size-2.5 rounded-full bg-white/40" />
                <span className="size-2.5 rounded-full bg-white/40" />
                <span className="size-2.5 rounded-full bg-white/40" />
              </div>
              <div className="absolute inset-0 grid place-items-center">
                <div className="text-6xl font-black text-white/30 font-mono group-hover:scale-110 transition-transform duration-500">
                  {p.code}
                </div>
              </div>
              <div className="absolute bottom-0 inset-x-0 h-1/2 bg-gradient-to-t from-card/80 to-transparent" />
            </div>

            <div className="p-5 flex-1 flex flex-col">
              <h3 className="font-bold text-lg group-hover:text-gradient transition">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground flex-1">{p.desc}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <span key={t} className="px-2 py-0.5 text-[11px] rounded-md bg-secondary font-mono">{t}</span>
                ))}
              </div>

              <div className="mt-5 flex gap-2">
                <a href="#" className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-gradient-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition">
                  <ExternalLink className="size-3.5" /> Demo
                </a>
                <a href="#" className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg glass-strong text-sm font-medium hover:bg-white/5 transition">
                  <Github className="size-3.5" /> Code
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
