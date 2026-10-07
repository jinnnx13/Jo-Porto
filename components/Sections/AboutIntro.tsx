import  SplitSection  from "@/components/ui/SplitSection"

export default function AboutIntro(){
    return(
        <SplitSection
        id="myself"
        title="Introduction"
        description="First paragraph…"
        image="/images/sample1.webp"
        imageAlt="Introduction image"
      >
        <p className="max-w-2xl text-lg text-slate-500 dark:text-slate-400">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        </p>
      </SplitSection>
    )
}