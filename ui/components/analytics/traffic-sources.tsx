"use client";

import { useState } from "react";
import { Globe } from "lucide-react";
import { Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import Loading from "@/components/ui/loading";
import { TrafficTooltip } from "@/components/analytics/traffic-tooltip";

type ReferrerData = {
    source: string;
    clicks: number;
};

const chartColors = [
    "#15d79d",
    "#5231cb",
    "#d8537d",
    "#f0cd40",
    "#a4e4fd",
];

export function TrafficSources() {

    const [sources, setSources] = useState<ReferrerData[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const chartData = sources.map((source, index) => ({
        ...source,
        fill: chartColors[index],
    }));

    return (
        <section className="animate-fade-up rounded-xl border bg-card min-h-75 p-5 [animation-delay:320ms]">
            <div className="flex items-center gap-4">
                <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Globe className="size-5" />
                </div>

                <div>
                    <h2 className="font-semibold tracking-tight">
                        Traffic Sources
                    </h2>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                        Where your visitors are coming from.
                    </p>
                </div>
            </div>

            <div className="mt-5">
                {isLoading ? (
                    <Loading message="Loading traffic sources..." />
                ) : error ? (
                    <div className="flex h-64 items-center justify-center">
                        <p className="text-sm text-destructive">
                            {error}
                        </p>
                    </div>
                ) : sources.length === 0 ? (
                    <div className="flex h-64 flex-col items-center justify-center gap-2">
                        <Globe className="size-6 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground">
                            No traffic source data available yet.
                        </p>
                    </div>
                ) : (
                    <div className="grid items-center gap-6 md:grid-cols-2">
                        {/* Pie chart */}
                        <div className="h-64 min-w-0">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={chartData}
                                        dataKey="clicks"
                                        nameKey="source"
                                        cx="50%"
                                        cy="50%"
                                        innerRadius="35%"
                                        outerRadius="82%"
                                        paddingAngle={1}
                                        stroke="var(--card)"
                                        strokeWidth={2}
                                    />

                                    <Tooltip content={<TrafficTooltip />} />

                                </PieChart>
                            </ResponsiveContainer>
                        </div>

                        {/* Referrer list */}
                        <div className="space-y-4">
                            {chartData.map((source) => (
                                <div
                                    key={source.source}
                                    className="flex items-center justify-between gap-3"
                                >
                                    <div className="flex min-w-0 items-center gap-2.5">
                                        <span
                                            className="size-3 shrink-0 rounded-sm"
                                            style={{
                                                backgroundColor: source.fill,
                                            }}
                                        />

                                        <span className="truncate text-sm font-medium">
                                            {source.source}
                                        </span>
                                    </div>

                                    <span className="shrink-0 text-sm font-semibold tabular-nums">
                                        {source.clicks.toLocaleString("en-IN")}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
