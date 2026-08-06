interface StatusBadgeProps {
    label: string;
    color?:
        | "green"
        | "yellow"
        | "red"
        | "blue";
}

const colors = {
    green:
        "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",

    yellow:
        "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",

    red:
        "bg-red-500/10 text-red-400 border-red-500/20",

    blue:
        "bg-sky-500/10 text-sky-400 border-sky-500/20",
};

export default function StatusBadge({
    label,
    color = "green",
}: StatusBadgeProps) {
    return (
        <span
            className={`
                inline-flex
                rounded-full
                border
                px-3
                py-1
                text-xs
                font-semibold
                ${colors[color]}
            `}
        >
            {label}
        </span>
    );
}