/* eslint-disable @next/next/no-img-element */

"use client";

import { Download } from "lucide-react";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import Loading from "@/components/ui/loading";
import { LinkStatus } from "@/components/links/link-status";
import type { LinkData } from "@/components/links/link-item";

type QrCodeDialogProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    link: LinkData;
    shortLink: string;
    isActive: boolean;
    qrCode: string;
    isGeneratingQr: boolean;
    qrError: string;
};

export function QrCodeDialog({
    open,
    onOpenChange,
    link,
    shortLink,
    isActive,
    qrCode,
    isGeneratingQr,
    qrError,
}: QrCodeDialogProps) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-sm">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        QR Code
                        <LinkStatus
                            isActive={isActive}
                            link={link}
                            hideOnActive
                        />
                    </DialogTitle>

                    <DialogDescription>
                        Scan this QR code to visit your shortened link.
                    </DialogDescription>
                </DialogHeader>

                <div className="flex flex-col items-center gap-4 py-4">
                    {isGeneratingQr ? (
                        <Loading message="Generating QR code..." />
                    ) : qrError ? (
                        <p className="text-sm text-destructive">
                            {qrError}
                        </p>
                    ) : qrCode ? (
                        <>
                            <div className="rounded-xl border bg-white p-4">
                                <img
                                    src={qrCode}
                                    alt={`QR code for ${shortLink}`}
                                    className="size-64 object-contain"
                                />
                            </div>

                            <p className="max-w-full break-all text-center text-sm text-muted-foreground">
                                {shortLink}
                            </p>
                        </>
                    ) : null}
                </div>

                <DialogFooter>
                    <button
                        type="button"
                        onClick={() => onOpenChange(false)}
                        className="interactive-focus rounded-lg border px-4 py-2 text-sm font-medium transition-colors hover:bg-accent"
                    >
                        Close
                    </button>

                    <a
                        href={qrCode || undefined}
                        download={`qr-${link.shortCode}.png`}
                        aria-disabled={!qrCode || isGeneratingQr}
                        onClick={(event) => {
                            if (!qrCode || isGeneratingQr) {
                                event.preventDefault();
                            }
                        }}
                        className="interactive-focus inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 aria-disabled:pointer-events-none aria-disabled:opacity-50"
                    >
                        <Download className="size-4" />
                        Download PNG
                    </a>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
