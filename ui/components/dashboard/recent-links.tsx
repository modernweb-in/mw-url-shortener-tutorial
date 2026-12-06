"use client";

import { useState } from "react";
import { Link2 } from "lucide-react";

import Loading from "@/components/ui/loading";
import { LinksTable } from "@/components/links/links-table";
import type { LinkData } from "@/components/links/link-item";
import Link from "next/link";

type RecentLinksProps = {
    onLinkChanged?: () => void
};

type ApiLink = Omit<LinkData, "isExpired">;

export function RecentLinks({ onLinkChanged }: RecentLinksProps) {
    
    const [links, setLinks] = useState<LinkData[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    return (
        <section className="animate-fade-up overflow-hidden rounded-xl border bg-card">
            {/* Section header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b p-5">
                <div>
                    <h3 className="font-semibold tracking-tight">
                        Recent Links
                    </h3>

                    <p className="mt-1 text-sm text-muted-foreground">
                        Your recently created shortened URLs.
                    </p>
                </div>

                <Link
                    href="/links"  
                    className="interactive-focus rounded-lg px-3 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/5"
                >
                    View all
                </Link>
            </div>

            {/* Loading */}
            {isLoading && (
                <div className="flex min-h-48 items-center justify-center">
                    <Loading message="Loading your links..." />
                </div>
            )}

            {/* Error */}
            {!isLoading && error && (
                <div className="flex min-h-48 flex-col items-center justify-center gap-3 p-5 text-center">
                    <p className="text-sm text-destructive">{error}</p>

                    <button
                        type="button"
                        onClick={() => window.location.reload()}
                        className="text-sm font-medium text-primary hover:underline"
                    >
                        Try again
                    </button>
                </div>
            )}

            {/* Empty state */}
            {!isLoading && !error && links.length === 0 && (
                <div className="flex min-h-48 flex-col items-center justify-center gap-2 p-5 text-center">
                    <Link2 className="size-8 text-muted-foreground/50" />

                    <p className="font-medium">No links yet</p>

                    <p className="text-sm text-muted-foreground">
                        Create your first short link to see it here.
                    </p>
                </div>
            )}

            {/* Links table */}
            {!isLoading && !error && links.length > 0 && (
                <LinksTable links={links} onLinkChanged={onLinkChanged} />
            )}

            {/* Footer */}
            {!isLoading && !error && links.length > 0 && (
                <div className="border-t px-5 py-3">
                    <p className="text-xs text-muted-foreground">
                        Showing {links.length} recent links
                    </p>
                </div>
            )}
        </section>
    );
}
