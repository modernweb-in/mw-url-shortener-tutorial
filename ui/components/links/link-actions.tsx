"use client";

import {
    Copy,
    Check,
    ExternalLink,
    MoreHorizontal,
    Pencil,
    Power,
    Trash2,
    QrCode,
} from "lucide-react";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type LinkActionsProps = {
    shortCode: string;
    originalUrl: string;
    isActive: boolean;
    isCopied: boolean;
    isToggling: boolean;
    isMenuOpen: boolean;
    onMenuOpenChange: (open: boolean) => void;
    onCopy: () => void;
    onOpenDestination: () => void;
    onOpenQr: () => void;
    onEdit: () => void;
    onToggleStatus: () => void;
    onDelete: () => void;
};

export function LinkActions({
    shortCode,
    isActive,
    isCopied,
    isToggling,
    isMenuOpen,
    onMenuOpenChange,
    onCopy,
    onOpenDestination,
    onOpenQr,
    onEdit,
    onToggleStatus,
    onDelete,
}: LinkActionsProps) {
    return (
        <div className="flex items-center justify-end gap-1">
            <button
                type="button"
                onClick={onCopy}
                aria-label={`Copy shortened link ${shortCode}`}
                className="interactive-focus flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
                {isCopied ? (
                    <Check className="size-4 text-emerald-600" />
                ) : (
                    <Copy className="size-4" />
                )}
            </button>

            <button
                type="button"
                disabled={!isActive}
                aria-label={`Open destination for ${shortCode}`}
                onClick={onOpenDestination}
                className="interactive-focus flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
            >
                <ExternalLink className="size-4" />
            </button>

            <DropdownMenu
                open={isMenuOpen}
                onOpenChange={(open, eventDetails) => {
                    const trigger = eventDetails.event.target as HTMLElement | null;

                    if (trigger?.id === "link-toggle") {
                        onMenuOpenChange(true);
                    } else {
                        onMenuOpenChange(open);
                    }
                }}
            >
                <DropdownMenuTrigger
                    type="button"
                    aria-label={`More actions for ${shortCode}`}
                    className="interactive-focus flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                >
                    <MoreHorizontal className="size-4" />
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end" className="w-44">
                    <DropdownMenuItem
                        id="link-qr"
                        onClick={onOpenQr}
                        disabled={isToggling}
                    >
                        <QrCode className="mr-2 size-4" />
                        QR Code
                    </DropdownMenuItem>

                    <DropdownMenuSeparator />

                    <DropdownMenuItem
                        id="link-edit"
                        onClick={onEdit}
                        disabled={isToggling}
                    >
                        <Pencil className="mr-2 size-4" />
                        Edit link
                    </DropdownMenuItem>

                    <DropdownMenuItem
                        id="link-toggle"
                        onClick={onToggleStatus}
                        disabled={isToggling}
                    >
                        <Power className="mr-2 size-4" />
                        {isToggling
                            ? "Updating..."
                            : isActive
                              ? "Disable link"
                              : "Enable link"}
                    </DropdownMenuItem>

                    <DropdownMenuSeparator />

                    <DropdownMenuItem
                        id="link-delete"
                        className="text-destructive focus:text-destructive"
                        onClick={onDelete}
                        disabled={isToggling}
                    >
                        <Trash2 className="mr-2 size-4" />
                        Delete link
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    );
}
