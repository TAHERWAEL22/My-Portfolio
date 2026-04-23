import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-between overflow-hidden bg-background px-4 sm:px-8">
      <Navbar />
      <div className="w-full max-w-7xl">
        <Hero />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </div>
      <Footer />
    </main>
  );
}
