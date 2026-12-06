"use client";

import { useState } from "react";
import { Link2, ChevronDown, ChevronUp, Trophy } from "lucide-react";
import Loading from "@/components/ui/loading";

type LinkData = {
    id: string;
    shortCode: string;
    title: string | null;
    originalUrl: string;
    clicks: number;
};

export function TopPerformingLinks() {
    
    const [links, setLinks] = useState<LinkData[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <section className="animate-fade-up rounded-xl border bg-card p-5 [animation-delay:240ms] min-h-50">
            {/* Header */}
            <div className="flex items-start gap-4">
                <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Trophy className="size-5" />
                </div>

                <div>
                    <h2 className="font-semibold tracking-tight">
                        Top Performing Links
                    </h2>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                        Your most-clicked links, ranked by performance.
                    </p>
                </div>
            </div>

            {/* Content */}
            <div className="mt-5">
                {isLoading ? (
                    <Loading message="Loading links..." />
                ) : error ? (
                    <div className="flex h-32 items-center justify-center">
                        <p className="text-sm text-destructive">{error}</p>
                    </div>
                ) : links.length === 0 ? (
                    <div className="flex h-32 flex-col items-center justify-center gap-2">
                        <Link2 className="size-6 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground">
                            No links available yet.
                        </p>
                    </div>
                ) : (
                    <>
                        <div className="grid gap-3 lg:grid-cols-2">
                            {links.map((link, index) => {
                                return (
                                    <div
                                        key={link.id}
                                        className={`flex min-w-0 items-center justify-between gap-3 rounded-xl border p-4 transition-colors hover:bg-muted/40 border-border bg-card ${
                                            index >= 5 && !isExpanded
                                                ? "hidden lg:flex"
                                                : "flex"
                                        }`}
                                    >
                                        <div className="flex min-w-0 items-center gap-3">
                                            <div
                                                className={`flex size-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold bg-muted text-muted-foreground`}
                                            >
                                                {index + 1}
                                            </div>

                                            <div className="min-w-0">
                                                <p className="truncate text-sm font-semibold">
                                                    {link.title ||
                                                        link.shortCode}
                                                </p>

                                                <p className="truncate text-xs text-muted-foreground">
                                                    {link.originalUrl}
                                                </p>

                                                <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                                                    <Link2 className="size-3 shrink-0" />
                                                    <span className="truncate">
                                                        {link.shortCode}
                                                    </span>
                                                </p>
                                            </div>
                                        </div>

                                        <div className="shrink-0 text-right">
                                            <p
                                                className={`text-base font-bold tabular-nums`}
                                            >
                                                {link.clicks.toLocaleString(
                                                    "en-IN",
                                                )}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                clicks
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Expand / collapse on smaller screens */}
                        {links.length > 5 && (
                            <button
                                type="button"
                                onClick={() =>
                                    setIsExpanded((previous) => !previous)
                                }
                                className="interactive-button mt-4 flex w-full items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground lg:hidden"
                            >
                                {isExpanded ? (
                                    <>
                                        Show less
                                        <ChevronUp className="size-4" />
                                    </>
                                ) : (
                                    <>
                                        Show {links.length - 5} more
                                        <ChevronDown className="size-4" />
                                    </>
                                )}
                            </button>
                        )}
                    </>
                )}
            </div>
        </section>
    );
}
