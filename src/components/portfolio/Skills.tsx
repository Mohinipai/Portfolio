import { motion } from "framer-motion";
import { Section } from "./Section";

const technical = [
  { name: "Java", level: 88 },
  { name: "Python", level: 85 },
  { name: "MySQL", level: 82 },
  { name: "Backend Development", level: 86 },
  { name: "API Integration", level: 84 },
  { name: "Flutter", level: 72 },
  { name: "Data Management", level: 80 },
  { name: "MS Excel", level: 88 },
  { name: "Documentation", level: 90 },
  { name: "Problem Solving", level: 92 },
];

const soft = ["Communication", "Teamwork", "Time Management", "Leadership"];

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title={<>The <span className="text-gradient">tech stack</span> I work with</>}
      subtitle="A blend of solid engineering fundamentals and the soft skills to ship in real teams."
    >
      <div className="grid lg:grid-cols-[1.4fr_1fr] gap-8">
        {/* Technical */}
        <div className="glass rounded-3xl p-7">
          <div className="flex items-center gap-2 mb-6">
            <span className="size-2 rounded-full bg-gradient-primary" />
            <h3 className="font-semibold text-lg">Technical</h3>
          </div>
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-5">
            {technical.map((s, i) => (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
              >
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="font-medium">{s.name}</span>
                  <span className="text-muted-foreground font-mono text-xs">{s.level}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${s.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 + i * 0.05, ease: "easeOut" }}
                    className="h-full bg-gradient-primary rounded-full"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Soft */}
        <div className="glass rounded-3xl p-7">
          <div className="flex items-center gap-2 mb-6">
            <span className="size-2 rounded-full bg-accent" />
            <h3 className="font-semibold text-lg">Soft skills</h3>
          </div>
          <div className="flex flex-wrap gap-3">
            {soft.map((s, i) => (
              <motion.span
                key={s}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.08 }}
                className="px-4 py-2 rounded-xl glass-strong text-sm font-medium border-gradient relative"
              >
                {s}
              </motion.span>
            ))}
          </div>

          <div className="mt-8 p-5 rounded-2xl bg-gradient-to-br from-primary/15 to-accent/15 border border-white/5">
            <p className="text-sm text-muted-foreground leading-relaxed">
              "I believe great software comes from <span className="text-foreground font-medium">curiosity</span>,{" "}
              <span className="text-foreground font-medium">clarity</span>, and{" "}
              <span className="text-foreground font-medium">collaboration</span>."
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
