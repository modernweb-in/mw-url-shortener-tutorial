import { AppShell } from "@/components/layout/app-shell";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Analytics"
}

export default function Layout({ children }: { children: React.ReactNode }) {

    return (
        <AppShell
            title="Analytics"
            description="Understand how your short links are performing."
        >
            { children }
        </AppShell>
    )

}