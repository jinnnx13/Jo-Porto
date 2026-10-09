"use client";
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Experience } from "@/types/experience";
import ExperienceItem from "./ExperienceItem";

const INITIAL_COUNT = 3;

export default function ExperienceTimeline({items} : {items: Experience[]}){
    const [expanded, setExpanded] = useState(false);

    const hasMore = items.length > INITIAL_COUNT;
    const visibleItems = expanded ? items : items.slice(0, INITIAL_COUNT);
    const hiddenCount = items.length - INITIAL_COUNT;

    return (
        <ul className="relative mt-12">
            {/* the center line */}
            <span
                aria-hidden
                className="absolute left-4 top-0 h-full w-px -translate-x-1/2 bg-border md:left-1/2"
            />
            {visibleItems.map((item,i) =>(
                <ExperienceItem
                    key={item.id}
                    item={item}
                    side={i % 2 === 0 ? "left" : "right"}
                />
            ))}
             {hasMore && (
                <div className="mt-10 flex justify-center">
                    <Button variant="outline" onClick={() => {
                        setExpanded((prev) => !prev);
                        if (expanded){
                            document.getElementById("experience")?.scrollIntoView({behavior: "smooth"});
                        }
                    }
                    } aria-expanded={expanded} aria-controls="experience-list"
                    >
                        {expanded ? (
                            <>
                                Show Less <ChevronUp />
                            </>
                        ) : (
                            <>
                                Show {hiddenCount} More <ChevronDown />
                            </>
                        )}
                    </Button>
                </div>
            )} 
        </ul>
    )
}