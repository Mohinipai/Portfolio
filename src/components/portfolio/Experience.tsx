import { motion } from "framer-motion";
import { Section } from "./Section";
import { Briefcase, Megaphone } from "lucide-react";

const items = [
  {
    icon: Briefcase,
    role: "Backend Developer Intern",
    company: "Trustable",
    period: "Sep 2025 — Nov 2025",
    points: [
      "Integrated third-party APIs for payment processing, SMS and OTP verification.",
      "Improved backend services and database efficiency using MySQL.",
      "Collaborated cross-functionally to ship reliable production features.",
    ],
    tags: ["MySQL", "REST APIs", "Backend", "Java"],
  },
  {
    icon: Megaphone,
    role: "Campus Ambassador",
    company: "E-Cell, IIT Bombay",
    period: "Jun 2025 — Nov 2025",
    points: [
      "Led outreach campaigns reaching 500+ students across the campus.",
      "Increased event participation by 25% through strategic engagement.",
      "Coordinated workshops and information sessions end-to-end.",
    ],
    tags: ["Leadership", "Outreach", "Strategy"],
  },
];

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title={<>Where I've <span className="text-gradient">made an impact</span></>}
    >
      <div className="relative">
        <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/40 to-transparent" />
        <div className="space-y-12">
          {items.map((it, i) => (
            <motion.div
              key={it.role}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6 }}
              className={`relative grid sm:grid-cols-2 gap-6 sm:gap-12 ${i % 2 === 1 ? "sm:[&>*:first-child]:order-2" : ""}`}
            >
              <div className={`pl-12 sm:pl-0 ${i % 2 === 0 ? "sm:text-right sm:pr-8" : "sm:pl-8"}`}>
                <div className={`absolute left-2.5 sm:left-1/2 top-2 -translate-x-1/2 size-4 rounded-full bg-gradient-primary glow ring-4 ring-background`} />
                <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground">{it.period}</div>
                <h3 className="mt-2 text-xl font-bold">{it.role}</h3>
                <div className="text-gradient font-semibold">{it.company}</div>
                <div className={`mt-3 flex flex-wrap gap-2 ${i % 2 === 0 ? "sm:justify-end" : ""}`}>
                  {it.tags.map((t) => (
                    <span key={t} className="px-2.5 py-1 text-xs rounded-md glass font-mono">{t}</span>
                  ))}
                </div>
              </div>
              <div className={`pl-12 sm:pl-0 ${i % 2 === 0 ? "sm:pl-8" : "sm:pr-8"}`}>
                <div className="glass rounded-2xl p-5 glow-hover">
                  <div className="flex items-start gap-3">
                    <div className="size-10 rounded-xl bg-gradient-primary grid place-items-center shrink-0">
                      <it.icon className="size-5 text-primary-foreground" />
                    </div>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      {it.points.map((p) => (
                        <li key={p} className="flex gap-2">
                          <span className="text-primary mt-1">▸</span>
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
