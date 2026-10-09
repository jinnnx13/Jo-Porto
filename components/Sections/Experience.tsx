import SectionHeading from "../ui/SectionHeading";
import ExperienceTimeline from "./ExperienceTimeline";
import { getExperiences } from "@/lib/experience";

export default async function Experience() {
    const items = await getExperiences();

    return (
        <section id="experience" className="py-20">
            <SectionHeading>Professional Experience</SectionHeading>
            <ExperienceTimeline items={items} />
        </section>
    )
}