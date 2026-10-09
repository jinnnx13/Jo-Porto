"use client"

import { useState } from "react";
import { Server, Globe, Smartphone } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Expertise } from "@/lib/skills";

const icons = { server: Server, globe: Globe, smartphone: Smartphone };

export default function SkillsExplorer({ items }: { items: Expertise[] }) {
    const [selectedId, setSelectedId] = useState(items[0]?.id);
    const SelectedItem = items.find((i) => i.id === selectedId);

    return (
        <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-3">
                {items.map((item) => {
                    const Icon = icons[item.icon];
                    const active = item.id === selectedId;
                    return (
                        <button
                            key={item.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setSelectedId(item.id)}
                            className="text-center">
                                <Card
                                    className={cn(
                                        "h-full transition-colors hover:border-primary/50", active && "border-primary ring-1 ring-primary"
                                    )}
                                    >
                                        <CardHeader>
                                            <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-muted">
                                                <Icon className="size-6" />
                                            </div>
                                            <CardTitle>{item.title}</CardTitle>
                                            <CardDescription>{item.description}</CardDescription>
                                        </CardHeader>
                                    </Card>
                            </button>
                    )
                })}
            </div>
            <div className="flex flex-wrap gap-2 justify-center">
                {SelectedItem?.tech.map((t) => (
                    <Badge key={t} variant="secondary" className="rounded-full px-3 py-1">
                        {t}
                    </Badge>
                ))}
            </div>
        </div>
        
    )
} 