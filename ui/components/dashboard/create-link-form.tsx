"use client";

import { useState } from "react";
import { Link2, Sparkles, Check, Copy } from "lucide-react";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import Loading from "@/components/ui/loading";

type CreatedLink = {
    id: string;
    shortCode: string;
    originalUrl: string;
    title: string | null;
    shortUrl: string;
};

export function CreateLinkForm() {
    
    // create-link form UI states
    const [title, setTitle] = useState("");
    const [originalUrl, setOriginalUrl] = useState("");
    const [customAlias, setCustomAlias] = useState("");
    const [expiresAt, setExpiresAt] = useState("");
    const [minExpirationDate, setMinExpirationDate] = useState("");
    const [error, setError] = useState("");

    // created-link dialog UI states
    const [createdLink, setCreatedLink] = useState<CreatedLink | null>(null);
    const [isSuccessDialogOpen, setIsSuccessDialogOpen] = useState(false);
    const [copied, setCopied] = useState(false);

    // loading state
    const [isCreating, setIsCreating] = useState(false);

    return (
        <section className="animate-fade-up rounded-xl border bg-card p-6">
            {isCreating && <Loading message="Creating your short link" />}

            <Dialog
                open={isSuccessDialogOpen}
                onOpenChange={(open) => {
                    setIsSuccessDialogOpen(open);
                    if (!open) {
                        setCopied(false);
                    }
                }}
            >
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <div className="mb-2 flex size-12 items-center justify-center rounded-full bg-emerald-500/10">
                            <Check className="size-6 text-emerald-600" />
                        </div>

                        <DialogTitle>Your link is ready!</DialogTitle>

                        <DialogDescription>
                            Your shortened URL has been created successfully.
                        </DialogDescription>
                    </DialogHeader>

                    {createdLink && (
                        <div className="space-y-3">
                            {createdLink.title && (
                                <p className="text-sm font-medium">
                                    {createdLink.title}
                                </p>
                            )}

                            <div className="flex items-center gap-2 rounded-lg border bg-muted/40 p-3">
                                <Link2 className="size-4 shrink-0 text-primary" />

                                <a
                                    href={createdLink.shortUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="min-w-0 flex-1 truncate text-sm font-medium text-primary hover:underline"
                                >
                                    {createdLink.shortUrl}
                                </a>

                                <button
                                    type="button"
                                    onClick={() => {}}
                                    className="interactive-focus flex size-8 shrink-0 items-center justify-center rounded-md hover:bg-accent"
                                    aria-label="Copy shortened URL"
                                >
                                    {copied ? (
                                        <Check className="size-4 text-emerald-600" />
                                    ) : (
                                        <Copy className="size-4" />
                                    )}
                                </button>
                            </div>

                            <p className="break-all text-xs text-muted-foreground">
                                Destination: {createdLink.originalUrl}
                            </p>
                        </div>
                    )}

                    <DialogFooter>
                        <button
                            type="button"
                            onClick={() => {
                                setIsSuccessDialogOpen(false);
                                setCopied(false);
                            }}
                            className="interactive-button inline-flex h-10 items-center justify-center rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground"
                        >
                            Done
                        </button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            <div className="mb-6 flex items-start gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Link2 className="size-5" />
                </div>

                <div>
                    <h3 className="font-semibold tracking-tight">
                        Create a short link
                    </h3>

                    <p className="mt-1 text-sm text-muted-foreground">
                        Turn long URLs into short, shareable links.
                    </p>
                </div>
            </div>

            <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
                <div className="space-y-2">
                    <label htmlFor="title" className="text-sm font-medium">
                        Title
                    </label>

                    <input
                        id="title"
                        type="text"
                        maxLength={50}
                        placeholder="Title...(optional)"
                        disabled={isCreating}
                        value={title}
                        onChange={(event) => {
                            setTitle(event.target.value);
                            setError("");
                        }}
                        className="interactive-focus h-11 w-full rounded-lg border bg-background px-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-ring mt-1"
                    />

                    <p className="text-xs text-muted-foreground">
                        Give your link a short, descriptive title (optional, max
                        50 characters).
                    </p>
                </div>

                <div className="space-y-2">
                    <label
                        htmlFor="originalUrl"
                        className="text-sm font-medium"
                    >
                        Destination URL
                    </label>

                    <input
                        id="originalUrl"
                        type="url"
                        placeholder="https://example.com/your/long/url"
                        value={originalUrl}
                        onChange={(event) => {
                            setOriginalUrl(event.target.value);
                            setError("");
                        }}
                        disabled={isCreating}
                        required
                        className="interactive-focus h-11 w-full rounded-lg border bg-background px-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-ring mt-1"
                    />

                    <p className="text-xs text-muted-foreground">
                        Enter the complete URL you want visitors to reach.
                    </p>
                </div>

                <div className="space-y-2">
                    <label
                        htmlFor="customAlias"
                        className="text-sm font-medium"
                    >
                        Custom alias{" "}
                        <span className="font-normal text-muted-foreground">
                            (Optional)
                        </span>
                    </label>

                    <div className="flex h-11 overflow-hidden rounded-lg border bg-background focus-within:border-ring mt-1">
                        <div className="flex items-center border-r bg-muted px-3 text-sm text-muted-foreground">
                            {process.env.NEXT_PUBLIC_DOMAIN}/
                        </div>

                        <input
                            id="customAlias"
                            type="text"
                            placeholder="my-link"
                            value={customAlias}
                            onChange={(event) => {
                                setCustomAlias(event.target.value);
                                setError("");
                            }}
                            maxLength={30}
                            disabled={isCreating}
                            className="interactive-focus min-w-0 flex-1 bg-transparent px-3 text-sm outline-none placeholder:text-muted-foreground"
                        />
                    </div>

                    <p className="text-xs text-muted-foreground">
                        Leave empty to generate a random short code.
                    </p>
                </div>

                <div className="space-y-2">
                    <label htmlFor="expiresAt" className="text-sm font-medium">
                        Expiration date{" "}
                        <span className="font-normal text-muted-foreground">
                            (Optional)
                        </span>
                    </label>

                    <input
                        id="expiresAt"
                        type="datetime-local"
                        value={expiresAt}
                        min={minExpirationDate}
                        onChange={(event) => {
                            setExpiresAt(event.target.value);
                            setError("");
                        }}
                        disabled={isCreating}
                        className="interactive-focus mt-1 h-11 w-full rounded-lg border bg-background px-3 text-sm outline-none transition-colors focus:border-ring"
                    />

                    <p className="text-xs text-muted-foreground">
                        Leave empty if you want this link to remain active
                        indefinitely.
                    </p>
                </div>

                {error && (
                    <div
                        role="alert"
                        className="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive whitespace-pre-wrap"
                    >
                        {error}
                    </div>
                )}

                <button
                    type="submit"
                    className="interactive-button inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 sm:w-auto"
                    disabled={isCreating}
                >
                    <Sparkles className="size-4" />
                    Create short link
                </button>
            </form>
        </section>
    );
}
