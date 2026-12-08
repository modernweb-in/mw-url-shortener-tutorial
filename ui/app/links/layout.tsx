import { AppShell } from "@/components/layout/app-shell";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Manage Links"
}

export default function Layout({ children }: { children: React.ReactNode }) {

    return (
        <AppShell
            title="All Links"
            description="Manage and track all your shortened links."
        >
            { children }
        </AppShell>
    )

}