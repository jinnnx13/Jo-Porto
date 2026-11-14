import { cn } from "@/lib/utils";

type Props = {
    children: React.ReactNode;
    author: string;
    position?: "start" | "middle" | "end";
    seperator?: string;
    className?: string;
};

export default function Quote({
    children,
    author,
    position = "end",
    seperator = "—",
    className,
}: Props) {
    const text = <blockquote className="italic text-muted-foreground">{children}</blockquote>;
    
    const sep = (<span aria-hidden className="text-muted-foreground">{seperator}</span>);

    const credit = (<figcaption className = "text-sm font-medium">{author}</figcaption>);

    return (
        <figure className={cn("flex gap-2", position === "middle" ? "flex-col items-center text-center" : "flex-row flex-wrap items-baseline", className)}
        >
            {position === "start" ? (
                <>
                    {credit}
                    {sep}
                    {text}
                </>
            ) : (
                <>
                    {text}
                    {sep}
                    {credit}
                </>
            )}
        </figure>
    )
}