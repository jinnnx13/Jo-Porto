import SplitSection from "@/components/ui/SplitSection";
import SectionHeading from "../ui/SectionHeading";

export default function Education() {
    return (
        <>
            <SectionHeading>Educations</SectionHeading>
            <span className="flex items-start  text-slate-500 dark:text-slate-400">A brief overview of my educational background and academic achievements.</span>
        
            <SplitSection
                id="education1"
                reverse
                title="University of Brawijaya"
                description="A brief overview of my educational background and academic achievements."
                image="/images/sample1.webp"
                imageAlt="Education image of the website">

                    <p className="max-w-2xl text-lg text-slate-500 dark:text-slate-400">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                            </p>
            </SplitSection>

            <SplitSection
                id="education2"
                title="Bangkit Academy Graduate"
                description="A brief overview of my educational background and academic achievements."
                image="/images/sample1.webp"
                imageAlt="Education image of the website">

                    <p className="max-w-2xl text-lg text-slate-500 dark:text-slate-400">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                            </p>
            </SplitSection>
        </>
    )
}