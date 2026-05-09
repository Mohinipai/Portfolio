import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Download, Mail, ArrowRight, Github, Linkedin, Sparkles } from "lucide-react";
import profileImg from "@/assets/mohini-profile.jpeg";

const roles = ["Backend Developer", "Problem Solver", "Tech Explorer", "Future Software Engineer"];

function Typewriter() {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);

  useEffect(() => {
    const word = roles[i];
    const speed = del ? 50 : 90;
    const t = setTimeout(() => {
      if (!del && text === word) {
        setTimeout(() => setDel(true), 1400);
        return;
      }
      if (del && text === "") {
        setDel(false);
        setI((i + 1) % roles.length);
        return;
      }
      setText(word.substring(0, text.length + (del ? -1 : 1)));
    }, speed);
    return () => clearTimeout(t);
  }, [text, del, i]);

  return (
    <span className="text-gradient font-semibold">
      {text}
      <span className="inline-block w-[3px] h-[1em] bg-primary align-middle ml-1 animate-pulse" />
    </span>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,oklch(0.7_0.25_295/0.25),transparent_60%)]" />
      <div className="blob bg-[oklch(0.7_0.25_295)] size-[400px] -top-32 -left-20 animate-blob" />
      <div className="blob bg-[oklch(0.75_0.18_220)] size-[420px] top-40 -right-32 animate-blob" style={{ animationDelay: "4s" }} />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 grid lg:grid-cols-[1.3fr_1fr] gap-12 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs font-medium mb-6"
          >
            <Sparkles className="size-3.5 text-primary" />
            <span className="text-muted-foreground">Available for opportunities · 2026</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05]"
          >
            Hi, I'm <span className="text-gradient">Mohini Pai</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-5 text-lg sm:text-xl text-muted-foreground max-w-xl"
          >
            Backend Developer · CSBS Engineer · Tech Enthusiast
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-3 text-2xl sm:text-3xl font-medium min-h-[2.5rem]"
          >
            <Typewriter />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a
              href="#projects"
              onClick={(e) => { e.preventDefault(); document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); }}
              className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-primary text-primary-foreground font-medium glow-hover"
            >
              View Projects <ArrowRight className="size-4 group-hover:translate-x-1 transition" />
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass-strong font-medium hover:bg-white/5 transition"
            >
              <Download className="size-4" /> Resume
            </a>
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass-strong font-medium hover:bg-white/5 transition"
            >
              <Mail className="size-4" /> Contact
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-8 flex items-center gap-4 text-muted-foreground"
          >
            <a href="#" className="hover:text-foreground transition" aria-label="GitHub"><Github className="size-5" /></a>
            <a href="#" className="hover:text-foreground transition" aria-label="LinkedIn"><Linkedin className="size-5" /></a>
            <a href="mailto:hello@example.com" className="hover:text-foreground transition" aria-label="Email"><Mail className="size-5" /></a>
          </motion.div>
        </div>

        {/* Avatar / illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto"
        >
          <div className="relative size-72 sm:size-80 lg:size-96 animate-float">
            <div className="absolute inset-0 rounded-full bg-gradient-primary blur-3xl opacity-40" />
            <div className="relative size-full rounded-full glass-strong border-gradient grid place-items-center overflow-hidden">
              <img
                src={profileImg}
                alt="Mohini Ganapati Pai"
                className="size-full object-cover"
                loading="eager"
              />
            </div>
            {/* Floating tech chips */}
            {[
              { label: "{ }", x: "-10%", y: "10%", d: 0 },
              { label: "</>", x: "95%", y: "15%", d: 0.5 },
              { label: "API", x: "100%", y: "70%", d: 1 },
              { label: "SQL", x: "-15%", y: "75%", d: 1.5 },
              { label: "JVM", x: "45%", y: "-8%", d: 2 },
            ].map((c, i) => (
              <motion.div
                key={i}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: c.d }}
                style={{ left: c.x, top: c.y }}
                className="absolute glass-strong rounded-xl px-3 py-1.5 text-xs font-mono font-semibold text-gradient"
              >
                {c.label}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
