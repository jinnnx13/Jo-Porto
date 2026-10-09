import { Badge } from "../ui/badge";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Experience } from "@/types/experience";

type Props = {
    item: Experience;
    side: "left" | "right"
};

const fmt = new Intl.DateTimeFormat("en", {month: "short", year: "numeric"});

function formatRange(start: string, end: string | null){
    return `${fmt.format(new Date(start))} - ${end ? fmt.format(new Date(end)) : "Present"}`;
}

export default function ExperienceItem({item, side} : Props){
    const isLeft = side === "left";

    return (
        <li
            className={cn("relative pb-12 pl-12 last:pb-0 md:flex md:pl-0", isLeft ? "md:justify-start" : "md:justify-end")}
        >
            {/* dot on the timeline */}
            <span
                aria-hidden className="absolute left-4 top-6 size-3 -translate-x-1/2 rounded-full border=2 border-primary bg-background md:left-1/2" />
            {/* connector from the timeline to the card (the "fishbone") */}
            <span
                aria-hidden
                className={cn("absolute top-7.5 h-px w-8 bg-border left-4",
                    isLeft ? "md:left-auto md:right-1/2" : "md:left-1/2" 
                )} />
            <div className="md:w-[calc(50%-2rem)]">
                <Card>
                    <CardHeader>
                        <Badge variant="secondary" className="w-fit">
                            {formatRange(item.startDate, item.endDate)}
                        </Badge>
                        <CardTitle className="mt-2">{item.role}</CardTitle>
                        <CardDescription>
                            {item.company}
                            {item.location && ` · ${item.location}`}
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                        {item.highlights.length > 0 && (
                            <ul className="list-disc space-y-1 pl-5 text-sm">
                                {item.highlights.map((h) => (
                                    <li key={h}>{h}</li>
                                ))}
                            </ul>
                        )}
                        <div className="flex flex-wrap gap-2">
                            {item.technologies.map((tech) => (
                                <Badge key={tech} variant="outline">
                                    {tech}
                                </Badge>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </li>
    )
}