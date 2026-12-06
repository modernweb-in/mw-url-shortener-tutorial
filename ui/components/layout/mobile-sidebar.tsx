"use client";

import { Menu } from "lucide-react";
import { SidebarContent } from "./app-sidebar";
import {
    Sheet,
    SheetContent,
    SheetTrigger,
    SheetTitle,
} from "@/components/ui/sheet";

export function MobileSidebar() {
    return (
        <Sheet>
            <SheetTrigger
                type="button"
                aria-label="Open navigation menu"
                className="interactive-focus flex size-10 items-center justify-center rounded-lg border bg-card text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground lg:hidden"
            >  
                <Menu className="size-5" />
            </SheetTrigger>

            <SheetContent side="left" className="w-72 p-0">
                <SheetTitle className="sr-only">Navigation menu</SheetTitle>

                <SidebarContent />
            </SheetContent>
        </Sheet>
    );
}
