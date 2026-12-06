"use client";

import { LinkItem, type LinkData } from "./link-item";

type LinksTableProps = {
    links: LinkData[];
    onLinkChanged?: (deleted?: boolean) => void;
};

export function LinksTable({ links, onLinkChanged }: LinksTableProps) {
    return (
        <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
                <thead>
                    <tr className="border-b bg-muted/40 text-xs text-muted-foreground">
                        <th className="px-5 py-3 font-medium">Short link</th>

                        <th className="px-5 py-3 font-medium">Destination</th>

                        <th className="px-5 py-3 font-medium">Clicks</th>

                        <th className="px-5 py-3 font-medium">Created</th>

                        <th className="px-5 py-3 font-medium">Status</th>

                        <th className="px-5 py-3 text-right font-medium">
                            Actions
                        </th>
                    </tr>
                </thead>

                <tbody className="divide-y">
                    {links.map((link) => (
                        <LinkItem key={link.id} link={link} onLinkChanged={onLinkChanged} />
                    ))}
                </tbody>
            </table>
        </div>
    );
}
