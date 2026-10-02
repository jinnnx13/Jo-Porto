import Image from "next/image";
import SplitSection from "@/components/ui/SplitSection";

type Social = {name: string; href: string; icon: string};

const EMAIL = "jordan234xr@gmail.com";

const socials: Social[] =[
    { name: "GitHub", href: "https://github.com", icon: "vercel" },
    { name: "LinkedIn", href: "https://linkedin.com", icon: "vercel" },
    { name: "Twitter / X", href: "https://x.com", icon: "vercel" },
    { name: "Instagram", href: "https://instagram.com", icon: "vercel" },
    { name: "Email", href: `mailto:${EMAIL}`, icon: "vercel" },
];

export default function Contact() {
    return (
        <SplitSection
            id="contacts"
            reverse
            title="Get in touch"
            description="Have a project in mind or just want to say hi? Feel free to reach out. I'd love to connect."
            image="/images/sample1.webp"
            imageAlt="Contact image of the website"
            >
              <a href={`mailto:${EMAIL}`} className="text-lg text-slate-500 hover:underline dark:text-slate-400">{EMAIL}</a>
              <ul className="mt-6 flex flex-wrap gap-3">
                {socials.map((item) => (
                    <li key={item.name}>
                        <a href={item.href} target="_blank" rel="noopener noreferrer" aria-label={item.name} className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-slate-900 text-white shadow-sm transition-all duration-300 hover:scal-110 hover:bg-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-100 dark:hover:text-slate-900">
                            <Image
                                src={`/${item.icon}.svg`}
                                alt=""
                                width={20}
                                height={20}
                                className="h-5 w-5 dark:invert"
                            />
                        </a>
                    </li>
                ))}
                
              </ul>
            </SplitSection>
    )
}