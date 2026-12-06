"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Link2,
    ChartNoAxesCombined,
    Zap,
} from "lucide-react";

const navigationItems = [
    {
        label: "Overview",
        href: "/",
        icon: LayoutDashboard,
    },
    {
        label: "Links",
        href: "/links",
        icon: Link2,
    },
    {
        label: "Analytics",
        href: "/analytics",
        icon: ChartNoAxesCombined,
    }
];

export function SidebarContent() {
    const pathname = usePathname();

    return (
        <div className="flex h-full flex-col px-4 py-6">
            {/* Brand */}
            <Link href="/" className="mb-10 flex items-center gap-3 px-2">
                <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <Zap className="size-5" />
                </div>

                <div>
                    <h1 className="text-sm font-semibold tracking-tight">
                        URL Shortener
                    </h1>
                    <p className="text-xs text-muted-foreground">
                        by Modern Web
                    </p>
                </div>
            </Link>

            {/* Navigation */}
            <div className="mb-3 px-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Workspace
                </p>
            </div>

            <nav className="flex flex-col gap-1">
                {navigationItems.map((item) => {
                    const Icon = item.icon;

                    const isActive =
                        item.href === "/"
                            ? pathname === "/"
                            : pathname === item.href ||
                              pathname.startsWith(`${item.href}/`);

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            aria-current={isActive ? "page" : undefined}
                            className={`interactive-focus flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                                isActive
                                    ? "bg-primary/10 text-primary"
                                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                            }`}
                        >
                            <Icon className="size-4.5" />
                            {item.label}
                        </Link>
                    );
                })}
            </nav>

            {/* Bottom section */}
            <div className="mt-auto rounded-xl border bg-card p-4">
                <div className="mb-2 flex items-center gap-2">
                    <Zap className="size-4 text-primary" />
                    <span className="text-sm font-semibold">Modern Web</span>
                </div>

                <p className="text-xs leading-relaxed text-muted-foreground">
                    A production-minded URL management platform.
                </p>
            </div>
        </div>
    );
}

export function AppSidebar() {
    return (
        <aside className="hidden h-screen w-64 shrink-0 border-r bg-sidebar lg:block sticky top-0">
            <SidebarContent />
        </aside>
    );
}
