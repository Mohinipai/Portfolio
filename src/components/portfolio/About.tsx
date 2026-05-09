import { motion } from "framer-motion";
import { Section } from "./Section";
import { Brain, Code2, FileText, Rocket } from "lucide-react";

const highlights = [
  { icon: Code2, title: "Backend Focused", text: "Building robust APIs and database systems with Java, Python and MySQL." },
  { icon: Brain, title: "Analytical Mind", text: "Strong problem-solving with a structured approach to complex challenges." },
  { icon: FileText, title: "Detail Oriented", text: "Excellent documentation and operational management skills." },
  { icon: Rocket, title: "Always Shipping", text: "Curious about new tech and shipping things that solve real problems." },
];

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title={<>Engineer with a <span className="text-gradient">builder mindset</span></>}
      subtitle="A Computer Science & Business Systems student passionate about backend systems, APIs, and clean software craftsmanship."
    >
      <div className="grid lg:grid-cols-[1.1fr_1fr] gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-5 text-muted-foreground leading-relaxed text-lg"
        >
          <p>
            I'm <span className="text-foreground font-semibold">Mohini Pai</span>, a Computer Science & Business Systems engineering
            student blending <span className="text-foreground">technical depth</span> with{" "}
            <span className="text-foreground">business acumen</span>. I love designing
            backend services that scale, integrating APIs, and translating ambiguous
            requirements into clean, working software.
          </p>
          <p>
            From shipping payment integrations during my internship to leading outreach
            campaigns as a campus ambassador, I bring strong organizational, analytical,
            and communication skills to every team I join.
          </p>
          <p>
            I'm preparing for a future as a software engineer — and I'm just getting started.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4">
          {highlights.map((h, i) => (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-2xl p-5 glow-hover group"
            >
              <div className="size-10 rounded-xl bg-gradient-primary grid place-items-center mb-3 group-hover:scale-110 transition">
                <h.icon className="size-5 text-primary-foreground" />
              </div>
              <h3 className="font-semibold mb-1">{h.title}</h3>
              <p className="text-sm text-muted-foreground">{h.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
