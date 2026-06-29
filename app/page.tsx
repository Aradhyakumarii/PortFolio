import About from "@/components/About";
import Achievements from "@/components/Achievements";
import AIVision from "@/components/AIVision";
import Contact from "@/components/Contact";
import ExperienceSection from "@/components/ExperienceSection";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <main className="relative">
      <div className="aurora" aria-hidden />
      <Nav />
      <Hero />
      <About />
      <ExperienceSection />
      <Projects />
      <Skills />
      <Achievements />
      <AIVision />
      <Contact />
    </main>
  );
}
