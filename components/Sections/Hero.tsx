import SplitSection from "@/components/ui/SplitSection";
import LinkButton from "@/components/ui/LinkButton";

export default function Hero() {
    return (
        <SplitSection
            id="home"
            hero
            priority
            eyebrow="Jordan Xavier Rahmadhany"
            title="Full Stack Software Engineer"
            description="I'm Jordan, a Full-Stack Software Engineer focused on building robust, cross-platform (Web, Mobile, Desktop) solutions for enterprise-grade systems. I specialize in delivering unified, high-performance experiences across all client platforms."
            image="/images/sample1.webp"
            imageAlt="Hero image of the website"
            actions={
                <>
                    <LinkButton href="#projects">View Projects</LinkButton>
                    <LinkButton href="#Contacts" variant="secondary">Contact Me</LinkButton>
                </>
            }
        />
    );
}