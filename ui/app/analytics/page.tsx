"use client";

import { useState } from "react";
import { ChartNoAxesCombined, MousePointerClick } from "lucide-react";

import { StatCard } from "@/components/ui/stat-card";
import { ClickActivityChart } from "@/components/analytics/click-activity-chart";
import { TopPerformingLinks } from "@/components/analytics/top-performing-links";
import { TrafficSources } from "@/components/analytics/traffic-sources";

export type AnalyticsData = {
    totalLinks: number;
    totalClicks: number;
    activeLinks: number;
    expiredLinks: number;
};

export default function AnalyticsPage() {
    
    const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(false);

    const summaryStats = [
        {
            key: "totalClicks",
            title: "Total Clicks",
            description: "All-time clicks across your links",
            value: analytics?.totalClicks,
            icon: MousePointerClick,
            iconClass: "bg-violet-500/10 text-violet-600",
        },
        {
            key: "totalLinks",
            title: "Total Links",
            description: "Total links created",
            value: analytics?.totalLinks,
            icon: ChartNoAxesCombined,
            iconClass: "bg-blue-500/10 text-blue-600",
        },
    ] as const;

    const formatValue = (value: number | undefined) => {
        return value?.toLocaleString("en-IN") ?? "—";
    };

    return (
        <div className="space-y-6">
            {/* Summary cards */}
            <div className="grid gap-4 sm:grid-cols-2">
                {summaryStats.map((stat, index) => (
                    <StatCard
                        key={stat.key}
                        title={stat.title}
                        description={
                            error
                                ? "Unable to load statistics"
                                : stat.description
                        }
                        value={
                            isLoading
                                ? "..."
                                : error
                                  ? "—"
                                  : formatValue(stat.value)
                        }
                        icon={stat.icon}
                        iconClass={stat.iconClass}
                        animationDelay={index * 80}
                    />
                ))}
            </div>

            <ClickActivityChart />
            <TrafficSources />
            <TopPerformingLinks />
        </div>
    );
}
