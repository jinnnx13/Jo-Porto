// app/about/page.tsx
import Link from "next/link";
import { Button } from "@/components/ui/button";
import SplitSection from "@/components/ui/SplitSection";

export default function AboutHero() {
  return (
    <main>
      <SplitSection
        id="main"
        reverse
        title="About Me"
        description="A brief introduction of my journey and background as a software engineer."
        image="/images/sample1.webp"
        imageAlt="About me main image"
        priority
        actions={
          <Button size="lg">
            <Link href="#skills">Learn more</Link>
          </Button>
        }
      />
    </main>
  );
}