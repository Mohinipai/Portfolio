import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Experience } from "@/components/portfolio/Experience";
import { Projects } from "@/components/portfolio/Projects";
import { Education } from "@/components/portfolio/Education";
import { Achievements } from "@/components/portfolio/Achievements";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { CursorGlow, Loader, ScrollProgress } from "@/components/portfolio/Effects";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mohini Pai — Backend Developer & CSBS Engineer" },
      { name: "description", content: "Portfolio of Mohini Ganapati Pai — Computer Science & Business Systems engineer specializing in backend development, APIs, and modern software craftsmanship." },
      { property: "og:title", content: "Mohini Pai — Backend Developer & CSBS Engineer" },
      { property: "og:description", content: "Backend Developer · CSBS Engineer · Tech Enthusiast. Explore projects, experience and skills." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 700);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="relative">
      <Loader done={loaded} />
      <ScrollProgress />
      <CursorGlow />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
