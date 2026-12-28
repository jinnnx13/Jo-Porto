import Image from "next/image";
import SplitSection from "@/components/ui/SplitSection";
import { Icon, Mail } from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from "react-icons/fa6";
import { Button } from "@/components/ui/button";
import { ComponentType } from "react";
import { cn } from "cn";

type Social = {name: string; href: string; icon: ComponentType<{className?: string}>;};

const EMAIL = "jordan234xr@gmail.com";

const socials: Social[] =[
    { name: "GitHub", href: "https://github.com", icon: FaGithub },
    { name: "LinkedIn", href: "https://linkedin.com", icon: FaLinkedin },
    { name: "Twitter / X", href: "https://x.com", icon: FaTwitter },
    { name: "Instagram", href: "https://instagram.com", icon: FaInstagram },
    { name: "Email", href: `mailto:${EMAIL}`, icon: Mail },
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
                <div className="flex flex-col gap-6">
                    <a href={`mailto:${EMAIL}`} className="text-lg text-slate-500 hover:underline dark:text-slate-400">
                        {EMAIL}
                    </a>
                    <div className="flex flex-wrap items-center gap-3">
                        {socials.map((item) => (
                        <a
                            key={item.name}
                            href={item.href}
                            target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                            rel="noopener noreferrer"
                            aria-label={item.name}
                            className="flex size-14 shrink-0 items-center justify-center rounded-full bg-gray-700 text-gray-100 transition-all duration-300 ease-in-out hover:bg-gray-400"
                        >
                            <item.icon className="size-7" />
                        </a>
                        ))}
                    </div>
                </div>
            </SplitSection>
    )
}