"use client";

import { useState } from "react";
import { Link2, MousePointerClick, Activity, Clock } from "lucide-react";

import { StatCard } from "@/components/ui/stat-card";

export type AnalyticsData = {
    totalLinks: number;
    totalClicks: number;
    activeLinks: number;
    expiredLinks: number;
};

const statsConfig = [
    {
        key: "totalLinks",
        title: "Total Links",
        description: "Links created so far",
        icon: Link2,
        iconClass: "bg-blue-500/10 text-blue-600",
    },
    {
        key: "totalClicks",
        title: "Total Clicks",
        description: "Across all your links",
        icon: MousePointerClick,
        iconClass: "bg-violet-500/10 text-violet-600",
    },
    {
        key: "activeLinks",
        title: "Active Links",
        description: "Currently available",
        icon: Activity,
        iconClass: "bg-emerald-500/10 text-emerald-600",
    },
    {
        key: "expiredLinks",
        title: "Expired Links",
        description: "No longer accessible",
        icon: Clock,
        iconClass: "bg-amber-500/10 text-amber-600",
    },
] as const;

export function StatsCards() {

    const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(false);

    return (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {statsConfig.map((stat, index) => {
                const value = analytics
                    ? analytics[stat.key].toLocaleString("en-IN")
                    : "—";

                return (
                    <StatCard
                        key={stat.key}
                        title={stat.title}
                        description={
                            error
                                ? "Unable to load statistics"
                                : stat.description
                        }
                        value={isLoading ? "..." : error ? "—" : value}
                        icon={stat.icon}
                        iconClass={stat.iconClass}
                        animationDelay={index * 80}
                    />
                );
            })}
        </div>
    );
}
