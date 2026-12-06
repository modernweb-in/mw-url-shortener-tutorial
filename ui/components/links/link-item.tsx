"use client";

import { useState } from "react";

import { LinkStatus } from "@/components/links/link-status";
import { LinkActions } from "@/components/links/link-actions";
import { EditLinkDialog } from "@/components/links/dialogs/edit-link-dialog";
import { DeleteLinkDialog } from "@/components/links/dialogs/delete-link-dialog";
import { QrCodeDialog } from "@/components/links/dialogs/qr-code-dialog";
import { Link2 } from "lucide-react";

export type LinkData = {
    id: string;
    shortCode: string;
    originalUrl: string;
    title: string | null;
    createdAt: string;
    expiresAt: string | null;
    isActive: boolean;
    isExpired: boolean;
    clicks: number;
};

type LinkItemProps = {
    link: LinkData;
    onLinkChanged?: (deleted?: boolean) => void;
};

export function LinkItem({ link, onLinkChanged }: LinkItemProps) {
    
    // copy action state
    const [isCopied, setIsCopied] = useState(false);

    async function handleCopy() {
        //
    }

    // edit action states
    const [isEditOpen, setIsEditOpen] = useState(false);
    const [title, setTitle] = useState(link.title ?? "");
    const [originalUrl, setOriginalUrl] = useState(link.originalUrl);
    const [expiresAt, setExpiresAt] = useState("");
    const [minExpiry, setMinExpiry] = useState("");
    const [isSaving, setIsSaving] = useState(false);
    const [editError, setEditError] = useState("");

    async function handleUpdate() {
        //
    }

    // delete action states
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [deleteError, setDeleteError] = useState("");

    async function handleDelete() {
        //
    }

    // disable/enable action state + actions visibility state
    const [isToggling, setIsToggling] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    async function handleToggleStatus() {
        //
    }

    // qrcode states
    const [isQrOpen, setIsQrOpen] = useState(false);
    const [qrCode, setQrCode] = useState("");
    const [isGeneratingQr, setIsGeneratingQr] = useState(false);
    const [qrError, setQrError] = useState("");

    async function handleOpenQr() {
        //
    }

    // derived states
    const shortLink = `${process.env.NEXT_PUBLIC_DOMAIN}/${link.shortCode}`;
    const isActive = link.isActive && !link.isExpired;

    return (
        <tr className="transition-colors hover:bg-muted/30">
            {/* Short link */}
            <td className="whitespace-nowrap px-5 py-4">
                <div className="flex items-center gap-2">
                    <Link2 className="size-4 text-primary" />

                    <span className="font-medium text-primary">
                        {link.title || link.shortCode}
                    </span>
                </div>

                <p className="mt-1 pl-6 text-xs text-muted-foreground">
                    {shortLink}
                </p>
            </td>

            {/* Destination */}
            <td className="max-w-64 px-5 py-4">
                <span className="block truncate text-muted-foreground">
                    {link.originalUrl}
                </span>
            </td>

            {/* Clicks */}
            <td className="whitespace-nowrap px-5 py-4 font-medium tabular-nums">
                {link.clicks}
            </td>

            {/* Created date */}
            <td className="whitespace-nowrap px-5 py-4 text-muted-foreground">
                {new Date(link.createdAt).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                })}
            </td>

            {/* Status */}
            <td className="whitespace-nowrap px-5 py-4">
                <LinkStatus isActive={isActive} link={link} />
            </td>

            {/* Actions */}

            <td className="whitespace-nowrap px-5 py-4">
                <LinkActions
                    shortCode={link.shortCode}
                    originalUrl={link.originalUrl}
                    isActive={isActive}
                    isCopied={isCopied}
                    isToggling={isToggling}
                    isMenuOpen={isMenuOpen}
                    onMenuOpenChange={setIsMenuOpen}
                    onCopy={handleCopy}
                    onOpenDestination={() =>
                        window.open(
                            link.originalUrl,
                            "_blank",
                            "noopener,noreferrer",
                        )
                    }
                    onOpenQr={handleOpenQr}
                    onEdit={() => setIsEditOpen(true)}
                    onToggleStatus={handleToggleStatus}
                    onDelete={() => setIsDeleteOpen(true)}
                />

                <EditLinkDialog
                    open={isEditOpen}
                    onOpenChange={setIsEditOpen}
                    linkId={link.id}
                    title={title}
                    originalUrl={originalUrl}
                    expiresAt={expiresAt}
                    isSaving={isSaving}
                    editError={editError}
                    onTitleChange={setTitle}
                    onOriginalUrlChange={setOriginalUrl}
                    onExpiresAtChange={setExpiresAt}
                    onSave={handleUpdate}
                    minExpiry={minExpiry}
                />

                <QrCodeDialog
                    open={isQrOpen}
                    onOpenChange={setIsQrOpen}
                    link={link}
                    shortLink={shortLink}
                    isActive={isActive}
                    qrCode={qrCode}
                    isGeneratingQr={isGeneratingQr}
                    qrError={qrError}
                />

                <DeleteLinkDialog
                    open={isDeleteOpen}
                    onOpenChange={setIsDeleteOpen}
                    shortCode={link.shortCode}
                    isDeleting={isDeleting}
                    deleteError={deleteError}
                    onDelete={handleDelete}
                />
            </td>
        </tr>
    );
}
