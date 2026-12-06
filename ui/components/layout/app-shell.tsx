import { AppSidebar } from "./app-sidebar";
import { AppHeader } from "./app-header";

interface AppShellProps {
    children: React.ReactNode;
    title: string;
    description?: string;
}

export function AppShell({ children, title, description }: AppShellProps) {
    return (
        <div className="flex min-h-screen bg-background">
            <AppSidebar />

            <div className="flex min-w-0 flex-1 flex-col">
                <AppHeader title={title} description={description} />

                <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
            </div>
        </div>
    );
}
