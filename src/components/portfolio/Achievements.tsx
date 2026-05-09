import { motion } from "framer-motion";
import { Section } from "./Section";
import { Award, Trophy, BookOpen, Smartphone, Sparkles, Code2 } from "lucide-react";

const achievements = [
  { icon: Trophy, title: "Academic Topper", desc: "2023 & 2024 — top of the class." },
  { icon: Code2, title: "Codeblaze Coding Competition", desc: "Active competitive coding participant." },
  { icon: BookOpen, title: "Machine Learning Certified", desc: "Foundations of ML and applied techniques." },
  { icon: Smartphone, title: "Flutter Workshop", desc: "Hands-on cross-platform mobile dev." },
  { icon: Sparkles, title: "Consistent Excellence", desc: "Sustained high performance every semester." },
  { icon: Award, title: "Leadership Recognition", desc: "Standout campus ambassador impact." },
];

const certs = [
  { title: "Machine Learning Fundamentals", issuer: "Online Certification", year: "2024" },
  { title: "Flutter App Development", issuer: "Workshop", year: "2024" },
  { title: "Codeblaze Coding Event", issuer: "Participation", year: "2023" },
];

export function Achievements() {
  return (
    <Section
      id="achievements"
      eyebrow="Achievements & Certifications"
      title={<>Wins & <span className="text-gradient">credentials</span></>}
    >
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {achievements.map((a, i) => (
          <motion.div
            key={a.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.07 }}
            className="group glass rounded-2xl p-5 relative overflow-hidden glow-hover"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-accent/0 group-hover:from-primary/10 group-hover:to-accent/10 transition" />
            <div className="relative flex items-start gap-3">
              <div className="size-10 rounded-xl bg-secondary grid place-items-center group-hover:bg-gradient-primary transition">
                <a.icon className="size-5 text-foreground group-hover:text-primary-foreground transition" />
              </div>
              <div>
                <h3 className="font-semibold">{a.title}</h3>
                <p className="text-sm text-muted-foreground mt-0.5">{a.desc}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-16">
        <h3 className="text-center text-xs font-mono uppercase tracking-widest text-muted-foreground mb-6">Certifications</h3>
        <div className="grid sm:grid-cols-3 gap-4">
          {certs.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass-strong rounded-2xl p-5 border-gradient relative hover:-translate-y-1 transition"
            >
              <div className="text-xs font-mono text-gradient mb-2">{c.year}</div>
              <h4 className="font-bold">{c.title}</h4>
              <div className="text-sm text-muted-foreground mt-1">{c.issuer}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
