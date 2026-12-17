import { Navbar } from "@/components/Navbar";
import { Hero } from "@/features/hero/Hero";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        {/* Next: Work, Experience, About, Contact, AI chat */}
      </main>
    </>
  );
}
