interface Props {
    active: boolean;
}

export default function StatusBadge({
    active,
}: Props) {

    return (

        <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                active
                    ? "bg-emerald-500/20 text-emerald-400"
                    : "bg-slate-700 text-slate-300"
            }`}
        >
            {active
                ? "Active"
                : "Inactive"}
        </span>

    );

}