import { getExpertise } from "@/lib/skills";
import SkillsExplorer from "@/components/ui/skills-explorer";

export async function AboutSkills() {
    const expertise = await getExpertise();
    return (
        <section id="skills" className="py-10">
           <div className="flex flex-col items-center text-center">
                <h2 className="text-4xl font-bold text-slate-800 dark:text-slate-100">
                    Skills & Expertise
                </h2>
                <div className="mx-auto mt-2 mb-3 flex w-fit flex-col gap-1.5">
                    <span className="h-1 w-50 rounded-full bg-slate-900 dark:bg-slate-100" />
                    <span className="ml-8 h-1 w-30 rounded-full bg-slate-900 dark:bg-slate-100" />
                </div>
            </div>

            <SkillsExplorer items={expertise} />
        </section>
    )
}