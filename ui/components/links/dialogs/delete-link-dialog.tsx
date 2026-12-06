"use client";

import {
    AlertDialog,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";

type DeleteLinkDialogProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    shortCode: string;
    isDeleting: boolean;
    deleteError: string;
    onDelete: () => void;
};

export function DeleteLinkDialog({
    open,
    onOpenChange,
    shortCode,
    isDeleting,
    deleteError,
    onDelete,
}: DeleteLinkDialogProps) {
    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>
                        Delete this link?
                    </AlertDialogTitle>

                    <AlertDialogDescription>
                        This will permanently delete{" "}
                        <strong>{shortCode}</strong> and all
                        its associated click history. This action
                        cannot be undone.
                    </AlertDialogDescription>
                </AlertDialogHeader>

                {deleteError && (
                    <p className="text-sm text-destructive">
                        {deleteError}
                    </p>
                )}

                <AlertDialogFooter>
                    <AlertDialogCancel disabled={isDeleting}>
                        Cancel
                    </AlertDialogCancel>

                    <button
                        type="button"
                        onClick={onDelete}
                        disabled={isDeleting}
                        className="interactive-focus rounded-md bg-destructive px-4 py-2 text-sm font-medium text-destructive-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 text-white"
                    >
                        {isDeleting ? "Deleting..." : "Delete link"}
                    </button>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}