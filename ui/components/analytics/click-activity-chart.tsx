"use client";

import { useState } from "react";
import {
    Area,
    AreaChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";
import Loading from "@/components/ui/loading";

type ActivityData = {
    date: string;
    clicks: number;
};

export function ClickActivityChart() {
    
    const [activity, setActivity] = useState<ActivityData[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const formatDate = (date: string) => {
        return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            timeZone: "UTC",
        });
    };

    return (
        <section className="animate-fade-up rounded-xl border bg-card p-5 [animation-delay:160ms]">
            <div>
                <h2 className="font-semibold tracking-tight">Click Activity</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                    Track clicks across your links over the last seven days.
                </p>
            </div>

            <div className="mt-6 h-64">
                {isLoading ? (
                    <Loading message="Loading click activity..." />
                ) : error ? (
                    <div className="flex h-full items-center justify-center">
                        <p className="text-sm text-destructive">{error}</p>
                    </div>
                ) : activity.length === 0 ? (
                    <div className="flex h-full items-center justify-center">
                        <p className="text-sm text-muted-foreground">
                            No click activity available yet.
                        </p>
                    </div>
                ) : (
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                            data={activity}
                            margin={{
                                top: 10,
                                right: 10,
                                left: -20,
                                bottom: 0,
                            }}
                        >
                            <defs>
                                <linearGradient
                                    id="clickGradient"
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                >
                                    <stop
                                        offset="0%"
                                        stopColor="var(--chart-1)"
                                        stopOpacity={0.25}
                                    />
                                    <stop
                                        offset="95%"
                                        stopColor="var(--chart-1)"
                                        stopOpacity={0}
                                    />
                                </linearGradient>
                            </defs>

                            <CartesianGrid
                                strokeDasharray="3 3"
                                vertical={false}
                                stroke="var(--border)"
                            />

                            <XAxis
                                dataKey="date"
                                tickFormatter={formatDate}
                                tickLine={false}
                                axisLine={false}
                                tick={{
                                    fontSize: 12,
                                    fill: "var(--muted-foreground)",
                                }}
                                tickMargin={12}
                            />

                            <YAxis
                                allowDecimals={false}
                                tickLine={false}
                                axisLine={false}
                                tick={{
                                    fontSize: 12,
                                    fill: "var(--muted-foreground)",
                                }}
                            />

                            <Tooltip
                                labelFormatter={(label) =>
                                    formatDate(String(label))
                                }
                                formatter={(value) => [
                                    `${value} clicks`,
                                    "Clicks",
                                ]}
                                contentStyle={{
                                    backgroundColor: "var(--card)",
                                    border: "1px solid var(--border)",
                                    borderRadius: "10px",
                                    color: "var(--card-foreground)",
                                }}
                            />

                            <Area
                                type="monotone"
                                dataKey="clicks"
                                stroke="var(--chart-1)"
                                strokeWidth={2}
                                fill="url(#clickGradient)"
                                activeDot={{ r: 5 }}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                )}
            </div>
        </section>
    );
}
