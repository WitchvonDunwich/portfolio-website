import { Navbar } from "@/components/Navbar";
import { About } from "@/features/about/About";
import { Footer } from "@/features/contact/Footer";
import { Hero } from "@/features/hero/Hero";
import { Projects } from "@/features/projects/Projects";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        {/* Next: Experience and Education go here, before About */}
        <About />
      </main>
      <Footer />
      {/* Next: AI chat button */}
    </>
  );
}
