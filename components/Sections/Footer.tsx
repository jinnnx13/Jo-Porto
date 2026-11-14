import { Separator } from "@/components/ui/separator";

const OWNER = "Jordan Xavier Rahmadhany";
const START_YEAR = 2026;

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const years =
    currentYear > START_YEAR ? `${START_YEAR}–${currentYear}` : `${START_YEAR}`;

  return (
    <footer>
      <div className="mx-auto w-full max-w-6xl px-6">
        <Separator />
        <p className="py-8 text-center text-sm text-muted-foreground">
          © {years} {OWNER}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}