import { IndianRupee, CalendarDays, BarChart3 } from "lucide-react";

import { useRevenue } from "../../hooks/useRevenue";
import { useStore } from "../../contexts/StoreContext";

const currency = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
});

export default function RevenueOverview() {

    const { selectedStore } = useStore();

    const {
        data,
        isLoading,
        isError,
    } = useRevenue(selectedStore?.id);

    if (isLoading) {
        return (
            <div className="grid gap-6 md:grid-cols-3">
                {Array.from({ length: 3 }).map((_, index) => (
                    <div
                        key={index}
                        className="h-36 animate-pulse rounded-2xl bg-slate-900"
                    />
                ))}
            </div>
        );
    }

    if (isError || !data) {
        return (
            <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-6 text-red-300">
                Unable to load revenue overview.
            </div>
        );
    }

    return (
        <div className="grid gap-6 md:grid-cols-3">

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

                <IndianRupee
                    className="mb-4 text-emerald-400"
                    size={30}
                />

                <p className="text-slate-400">
                    Monthly Revenue
                </p>

                <h2 className="mt-3 text-3xl font-bold text-white">
                    {currency.format(Number(data.monthly_total))}
                </h2>

            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

                <BarChart3
                    className="mb-4 text-cyan-400"
                    size={30}
                />

                <p className="text-slate-400">
                    Average Daily Revenue
                </p>

                <h2 className="mt-3 text-3xl font-bold text-white">
                    {currency.format(Number(data.average_daily_revenue))}
                </h2>

            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

                <CalendarDays
                    className="mb-4 text-violet-400"
                    size={30}
                />

                <p className="text-slate-400">
                    Recorded Days
                </p>

                <h2 className="mt-3 text-3xl font-bold text-white">
                    {data.daily_revenue.length}
                </h2>

            </div>

        </div>
    );
}