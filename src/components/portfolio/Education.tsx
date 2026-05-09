import { motion } from "framer-motion";
import { Section } from "./Section";
import { GraduationCap, School } from "lucide-react";

const items = [
  {
    icon: GraduationCap,
    title: "B.E. in Computer Science & Business Systems",
    place: "Canara Engineering College",
    period: "Expected May 2026",
    desc: "Specializing in software engineering, databases, and business systems analysis.",
  },
  {
    icon: School,
    title: "Higher Secondary Education",
    place: "Saraswati PU College",
    period: "Completed",
    desc: "Science stream with consistent academic excellence.",
  },
];

export function Education() {
  return (
    <Section
      id="education"
      eyebrow="Education"
      title={<>My <span className="text-gradient">academic journey</span></>}
    >
      <div className="grid md:grid-cols-2 gap-6">
        {items.map((it, i) => (
          <motion.div
            key={it.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="glass rounded-2xl p-6 glow-hover relative overflow-hidden"
          >
            <div className="absolute -top-12 -right-12 size-40 rounded-full bg-gradient-primary opacity-10 blur-2xl" />
            <div className="size-12 rounded-2xl bg-gradient-primary grid place-items-center mb-4">
              <it.icon className="size-6 text-primary-foreground" />
            </div>
            <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground">{it.period}</div>
            <h3 className="mt-1 text-lg font-bold">{it.title}</h3>
            <div className="text-gradient font-semibold text-sm">{it.place}</div>
            <p className="mt-3 text-sm text-muted-foreground">{it.desc}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
