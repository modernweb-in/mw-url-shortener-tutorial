"use client";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import Loading from "@/components/ui/loading";

type EditLinkDialogProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    linkId: string;
    title: string;
    originalUrl: string;
    expiresAt: string;
    isSaving: boolean;
    editError: string;
    minExpiry: string;
    onTitleChange: (value: string) => void;
    onOriginalUrlChange: (value: string) => void;
    onExpiresAtChange: (value: string) => void;
    onSave: () => void;
};

export function EditLinkDialog({
    open,
    onOpenChange,
    linkId,
    title,
    originalUrl,
    expiresAt,
    isSaving,
    editError,
    minExpiry,
    onTitleChange,
    onOriginalUrlChange,
    onExpiresAtChange,
    onSave,
}: EditLinkDialogProps) {
    
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                {isSaving && <Loading message="Saving..." />}

                <DialogHeader>
                    <DialogTitle>Edit link</DialogTitle>
                    <DialogDescription>
                        Update the destination, title, or expiration
                        of your shortened link.
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-4 py-2">
                    <div className="space-y-2">
                        <Label htmlFor={`title-${linkId}`}>
                            Link title
                        </Label>
                        <Input
                            id={`title-${linkId}`}
                            value={title}
                            onChange={(event) =>
                                onTitleChange(event.target.value)
                            }
                            placeholder="e.g. My portfolio"
                            maxLength={50}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor={`url-${linkId}`}>
                            Destination URL
                        </Label>
                        <Input
                            id={`url-${linkId}`}
                            type="url"
                            value={originalUrl}
                            onChange={(event) =>
                                onOriginalUrlChange(event.target.value)
                            }
                            placeholder="https://example.com"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor={`expires-${linkId}`}>
                            Expiration date
                        </Label>
                        <Input
                            id={`expires-${linkId}`}
                            type="datetime-local"
                            value={expiresAt}
                            min={minExpiry}
                            onChange={(event) =>
                                onExpiresAtChange(event.target.value)
                            }
                        />
                        <p className="text-xs text-muted-foreground">
                            Leave empty if this link should never
                            expire.
                        </p>
                    </div>

                    {editError && (
                        <p className="text-sm text-destructive whitespace-pre-line">
                            {editError}
                        </p>
                    )}
                </div>

                <DialogFooter>
                    <button
                        type="button"
                        onClick={() => onOpenChange(false)}
                        disabled={isSaving}
                        className="interactive-focus rounded-lg border px-4 py-2 text-sm font-medium transition-colors hover:bg-accent disabled:opacity-50"
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        onClick={onSave}
                        disabled={isSaving || !originalUrl.trim()}
                        className="interactive-focus rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {isSaving ? "Saving..." : "Save changes"}
                    </button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
