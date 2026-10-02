import Image from "next/image";
import SectionHeading from "./SectionHeading";

type Props = {
    id: string;
    title: string;
    description: string;
    image: string;
    imageAlt: string;
    eyebrow?: string;
    children?: React.ReactNode;
    actions?: React.ReactNode;
    reverse?: boolean;
    priority?: boolean;
    hero?: boolean;
};

export default function SplitSection({
    id,
    title,
    description,
    image,
    imageAlt,
    eyebrow,
    children,
    actions,
    reverse = false,
    priority = false,
    hero = false,
}: Props) {
    return (<section id={id} className={`flex min-h-[calc(100vh-80px)] flex-col items-center justify-center gap-12 py-20 md:gap-16 lg:gap-24 ${reverse ? "md:flex-row-reverse" : "md:flex-row"}`} >
        <div className="flex flex-1 flex-col items-start">
            {eyebrow && (
                <span className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-slate-400">{eyebrow}</span>
                )}
            {hero ? (
                <h1 className="text-4xl font-extrabold tracking-light sm:text-6xl">
                    {title}
                </h1>
            ) : (
                <SectionHeading>{title}</SectionHeading>
            )}
            <p className="mt-6 max-w-2xl text-lg text-slate-500 dark:text-slate-400">
                {description}
            </p>
            {children && <div className="mt-6">{children}</div>}
            {actions && <div className="flex flex-wrap gap-4 pt-6">{actions} </div>}
        </div>
        <div className="relative flex flex-1 items-center justify-center">
            <div className="relative z-10 aspect-4/5 w-full max-w-200 overflow-hidden rounded-[40px] bg-slate-900 shadow-2xl md:max-w-100 lg:max-w-150">
                <Image 
                 src={image}
                 alt={imageAlt}
                 fill
                 className="object-cover object-center"
                 priority={priority}
                 />
            </div>
        </div>
    </section>
    )
    
} 