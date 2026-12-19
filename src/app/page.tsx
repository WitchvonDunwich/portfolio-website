import { Navbar } from "@/components/Navbar";
import { About } from "@/features/about/About";
import { Footer } from "@/features/contact/Footer";
import { Education } from "@/features/education/Education";
import { Experience } from "@/features/experience/Experience";
import { Hero } from "@/features/hero/Hero";
import { Projects } from "@/features/projects/Projects";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Education />
        <About />
      </main>
      <Footer />
      {/* Next: AI chat button */}
    </>
  );
}
