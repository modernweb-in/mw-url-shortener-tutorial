import type { LucideIcon } from "lucide-react";

type StatCardProps = {
    title: string;
    description: string;
    value: string;
    icon: LucideIcon;
    iconClass: string;
    animationDelay?: number;
};

export function StatCard({
    title,
    description,
    value,
    icon: Icon,
    iconClass,
    animationDelay = 0,
}: StatCardProps) {
    return (
        <div
            className="interactive-card animate-fade-up rounded-xl border bg-card p-5"
            style={{ animationDelay: `${animationDelay}ms` }}
        >
            <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground">
                    {title}
                </p>

                <div
                    className={`flex size-10 items-center justify-center rounded-lg ${iconClass}`}
                >
                    <Icon className="size-5" />
                </div>
            </div>

            <div className="mt-4">
                <h3 className="text-2xl font-semibold tracking-tight">
                    {value}
                </h3>

                <p className="mt-1 text-xs text-muted-foreground">
                    {description}
                </p>
            </div>
        </div>
    );
}
