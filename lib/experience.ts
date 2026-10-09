import type { Experience } from "@/types/experience";

const dummyExperiences: Experience[] = [
  {
    id: "1",
    role: "Software Engineer",
    company: "Company A",
    location: "Batam, ID",
    startDate: "2023-01-01",
    endDate: null,
    description: "Building and maintaining enterprise production-support systems.",
    highlights: [
      "Led a rewrite of the lot printing workflow",
      "Reduced scanning errors on the production floor",
    ],
    technologies: ["C#", ".NET", "Next.js", "Supabase"],
  },
  {
    id: "2",
    role: "Junior Developer",
    company: "Company B",
    startDate: "2021-02-01",
    endDate: "2022-12-01",
    description: "Developed mobile and desktop tools for warehouse operations.",
    highlights: ["Shipped an Android barcode scanning app"],
    technologies: ["Xamarin", "WinForms", "SQL Server"],
  },
  {
    id: "3",
    role: "Intern",
    company: "Company C",
    startDate: "2020-06-01",
    endDate: "2020-12-01",
    description: "Supported the engineering team with internal tooling.",
    highlights: [],
    technologies: ["C#", "SQL"],
  },
  {
    id: "4",
    role: "Software Engineer",
    company: "Company D",
    startDate: "2024-06-01",
    endDate: null,
    description: "...",
    highlights: [],
    technologies: ["React"],
  },
];

export async function getExperiences(): Promise<Experience[]> {
  // Later: replace with the real API call
  // const res = await fetch(`${process.env.API_URL}/experiences`, {
  //   next: { revalidate: 3600 },
  // });
  // if (!res.ok) throw new Error("Failed to load experiences");
  // return res.json();

  return [...dummyExperiences].sort(
    (a, b) => +new Date(b.startDate) - +new Date(a.startDate)
  );
}