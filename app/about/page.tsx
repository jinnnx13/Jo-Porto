
import AboutHero from "@/components/Sections/AboutHero";
import About from "@/components/Sections/About";
import AboutIntro from "@/components/Sections/AboutIntro";
import { AboutSkills } from "@/components/Sections/AboutSkills";
import Experience from "@/components/Sections/Experience";
import Education from "@/components/Sections/Education";
import QuoteSection from "@/components/Sections/QuoteSection";
import Footer from "@/components/Sections/Footer";

export default function AboutPage() {
    return (
        <main className="mx-auto w-full px-8 md:px-16 lg:px-24">
            {/* <AboutHero /> */}
            <About /> 
            <AboutIntro />
            <AboutSkills />
            <Experience />
            <Education />
            <QuoteSection />
            <Footer />
        </main>
    )
}