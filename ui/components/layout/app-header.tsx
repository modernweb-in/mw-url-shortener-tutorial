import { MobileSidebar } from "./mobile-sidebar";

interface AppHeaderProps {
    title: string;
    description?: string;
}

export function AppHeader({ title, description }: AppHeaderProps) {
    return (
        <header className="flex min-h-20 items-center justify-between border-b bg-background px-4 sm:px-6 lg:px-8 max-lg:sticky max-lg:top-0 max-lg:z-5">
            <div className="flex min-w-0 items-center md:items-start gap-5">
                <MobileSidebar />

                <div className="min-w-0">
                    <h2 className="truncate text-xl font-semibold tracking-tight">
                        {title}
                    </h2>

                    {description && (
                        <p className="mt-0.5 hidden text-sm text-muted-foreground sm:block">
                            {description}
                        </p>
                    )}
                </div>
            </div>
        </header>
    );
}
