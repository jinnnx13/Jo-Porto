import { getExpertise } from "@/lib/skills";
import SkillsExplorer from "@/components/ui/skills-explorer";

export async function AboutSkills() {
    const expertise = await getExpertise();
    return (
        <section id="skills" className="py-16">
            <SkillsExplorer items={expertise} />
        </section>
    )
}