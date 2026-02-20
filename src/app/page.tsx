import Header from "@/components/layout/Header";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Showreel from "@/components/sections/Showreel";
import Resume from "@/components/sections/Resume";

import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

// HMR Trigger
export default function Home() {
  // HMR Trigger - Cycle 3 (Final Custom BG)
  return (
    <main className="min-h-screen bg-background relative selection:bg-accent selection:text-black">
      <Hero />
      <About />
      <Projects />
      <Showreel />
      <Resume />

      <Contact />
      <Footer />
    </main>
  );
}
