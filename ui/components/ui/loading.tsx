import { Loader2 } from "lucide-react";

export default function Loading({
    message
}: { message?: string }){
    return (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 rounded-xl bg-background/75 backdrop-blur-[2px] animate-fade-in">
            <div className="flex size-11 items-center justify-center rounded-full bg-primary/10">
            <Loader2 className="size-5 animate-spin text-primary" />
            </div>

            <div className="text-center">
            <p className="text-sm font-semibold">
                {message || "Processing your request."}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
                Just a moment...
            </p>
            </div>
        </div>
    )
}