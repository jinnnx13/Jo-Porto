import Image from "next/image";
import Link from "next/link"; 
import Hero from "@/components/Sections/Hero";
import About from "@/components/Sections/About";
import Projects from "@/components/Sections/Project";
import Contact from "@/components/Sections/Contact";

export default function Home() {
  return (
    <main className="mx-auto w-full px-8 md:px-16 lg:px-24">
      <Hero />
      <About />
      <Projects />
      <Contact />
    </main>
  );
}
