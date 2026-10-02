import SplitSection from "@/components/ui/SplitSection";
import LinkButton from "@/components/ui/LinkButton";

export default function About() {
    return (
        <SplitSection
            id="about"
            reverse
            title="About Me"
            description="A brief introduction of my journey and background as a software engineer."
            image="/images/sample1.webp"
            imageAlt="About image of the website"
            actions={<LinkButton href="/about">Learn More</LinkButton>}
        />
    );
}