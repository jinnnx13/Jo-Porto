import SplitSection from "@/components/ui/SplitSection";
import LinkButton from "@/components/ui/LinkButton";

export default function Projects() {
  return (
    <SplitSection
      id="projects"
      title="Projects"
      description="A list of projects I've built and currently working on."
      image="/images/sample1.webp"
      imageAlt="Preview of my projects"
      actions={<LinkButton href="/projects">Details</LinkButton>}
    />
  );
}