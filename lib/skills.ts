export type Expertise = {
    id: string;
    title: string;
    description: string;
    icon: "server" | "globe" | "smartphone";
    tech: string[];
};

export async function getExpertise(): Promise<Expertise[]> {
  // TODO: replace with fetch(`${process.env.API_URL}/expertise`) or Supabase
  return [
    {
      id: "backend",
      title: "Backend",
      description: "APIs, data layers and services.",
      icon: "server",
      tech: [".NET", "Supabase", "PostgreSQL", "REST", "Docker"],
    },
    {
      id: "web",
      title: "Web",
      description: "Fast, accessible interfaces.",
      icon: "globe",
      tech: ["Next.js", "TypeScript", "Tailwind", "shadcn/ui"],
    },
    {
      id: "mobile",
      title: "Mobile",
      description: "Field and warehouse apps.",
      icon: "smartphone",
      tech: ["Xamarin", "Android", "Barcode/RFID"],
    },
  ];
}