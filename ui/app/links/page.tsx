"use client";

import { useEffect, useState } from "react";
import { Search, ChevronLeft, ChevronRight, Link2 } from "lucide-react";
import { LinksTable } from "@/components/links/links-table";
import type { LinkData } from "@/components/links/link-item";
import Loading from "@/components/ui/loading";

type ApiLink = Omit<LinkData, "isExpired">;

type Pagination = {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
};

type ApiResponse = {
    data: ApiLink[];
    pagination: Pagination;
};

const PAGE_SIZE = 50;

export default function LinksPage() {
    
    const [links, setLinks] = useState<LinkData[]>([]);
    const [pagination, setPagination] = useState<Pagination>({
        page: 1,
        limit: PAGE_SIZE,
        total: 0,
        totalPages: 0,
    });

    const [search, setSearch] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    const [refreshKey, setRefreshKey] = useState(0);

    const startItem =
        pagination.total === 0 ? 0 : (pagination.page - 1) * PAGE_SIZE + 1;

    const endItem = Math.min(pagination.page * PAGE_SIZE, pagination.total);

    return (
        <div className="space-y-6">

            {/* Search and total count */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-muted-foreground">
                    {pagination.total}{" "}
                    {pagination.total === 1 ? "link" : "links"} in total
                </p>

                <div className="relative w-full sm:max-w-sm">
                    <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                    <input
                        type="search"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search by title, code or URL..."
                        className="interactive-focus h-10 w-full rounded-lg border bg-background pl-9 pr-3 text-sm outline-none transition-colors focus:border-ring"
                    />
                </div>
            </div>

            {/* Links table */}
            <div className="overflow-hidden rounded-xl border bg-card">
                {isLoading ? (
                    <div className="relative flex min-h-60 flex-col items-center justify-center gap-3 px-4 text-center">
                        <Loading message="Fetching links..." />
                    </div>
                ) : error ? (
                    <div className="flex min-h-60 flex-col items-center justify-center gap-3 px-4 text-center">
                        <p className="text-sm text-destructive">{error}</p>
                        <button
                            onClick={() => {
                                setPagination((prev) => ({ ...prev }));
                            }}
                            className="text-sm font-medium text-primary hover:underline"
                        >
                            Try again
                        </button>
                    </div>
                ) : links.length === 0 ? (
                    <div className="flex min-h-60 flex-col items-center justify-center gap-3 px-4 text-center">
                        <div className="flex size-12 items-center justify-center rounded-full bg-muted">
                            <Link2 className="size-5 text-muted-foreground" />
                        </div>

                        <div>
                            <h3 className="font-medium">
                                {debouncedSearch
                                    ? "No matching links"
                                    : "No links yet"}
                            </h3>
                            <p className="mt-1 text-sm text-muted-foreground">
                                {debouncedSearch
                                    ? "Try searching with a different keyword."
                                    : "Create your first shortened link to see it here."}
                            </p>
                        </div>
                    </div>
                ) : (
                    <LinksTable links={links} onLinkChanged={handleLinkChanged} />
                )}
            </div>

            {/* Pagination */}
            {!isLoading && !error && pagination.total > 0 && (
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm text-muted-foreground">
                        Showing {startItem}–{endItem} of {pagination.total}{" "}
                        links
                    </p>

                    <div className="flex items-center gap-2">
                        <button
                            disabled={pagination.page <= 1}
                            onClick={() =>
                                setPagination((prev) => ({
                                    ...prev,
                                    page: prev.page - 1,
                                }))
                            }
                            className="inline-flex h-9 items-center gap-1 rounded-lg border px-3 text-sm transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-40"
                        >
                            <ChevronLeft className="size-4" />
                            Previous
                        </button>

                        <span className="px-2 text-sm tabular-nums text-muted-foreground">
                            Page {pagination.page} of {pagination.totalPages}
                        </span>

                        <button
                            disabled={pagination.page >= pagination.totalPages}
                            onClick={() =>
                                setPagination((prev) => ({
                                    ...prev,
                                    page: prev.page + 1,
                                }))
                            }
                            className="inline-flex h-9 items-center gap-1 rounded-lg border px-3 text-sm transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-40"
                        >
                            Next
                            <ChevronRight className="size-4" />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
