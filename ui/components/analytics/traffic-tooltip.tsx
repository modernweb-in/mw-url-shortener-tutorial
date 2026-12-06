type TrafficTooltipProps = {
    active?: boolean;
    payload?: {
        value?: number | string;
        payload: {
            source: string;
            clicks: number;
        };
    }[];
};

export function TrafficTooltip({ active, payload }: TrafficTooltipProps) {
    if (!active || !payload?.length) return null;

    const source = payload[0].payload.source;
    const clicks = payload[0].value ?? 0;

    return (
        <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 shadow-md">
            <p className="text-sm font-semibold text-slate-900">
                {source}
            </p>

            <p className="mt-1 text-sm text-slate-700">
                {Number(clicks).toLocaleString("en-IN")} clicks
            </p>
        </div>
    );
}