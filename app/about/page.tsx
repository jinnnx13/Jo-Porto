
import AboutHero from "@/components/Sections/AboutHero";
import AboutIntro from "@/components/Sections/AboutIntro";
import { AboutSkills } from "@/components/Sections/AboutSkills";
import Experience from "@/components/Sections/Experience";
export default function AboutPage() {
    return (
        <main className="mx-auto w-full px-8 md:px-16 lg:px-24">
            <AboutHero />
            <AboutIntro />
            <AboutSkills />
            <Experience />
        </main>
    )
}