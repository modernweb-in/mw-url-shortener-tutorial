import type { LinkData } from "./link-item";

type LinkStatusProps = {
    isActive: boolean;
    link: LinkData;
    hideOnActive?: boolean;
};

export function LinkStatus({
    isActive,
    link,
    hideOnActive = false,
}: LinkStatusProps) {
    if (hideOnActive && isActive && !link.isExpired) return null;

    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
                isActive
                    ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                    : link.isExpired
                      ? "bg-red-500/10 text-red-700 dark:text-red-400"
                      : "bg-amber-500/10 text-amber-700 dark:text-amber-400"
            }`}
        >
            <span
                className={`size-1.5 rounded-full ${
                    isActive
                        ? "bg-emerald-500"
                        : link.isExpired
                          ? "bg-red-500"
                          : "bg-amber-500"
                }`}
            />

            {isActive
                ? "Active"
                : link.isExpired
                  ? "Expired"
                  : "Disabled"}
        </span>
    );
}
