import {
    TrendingUp,
    TrendingDown,
} from "lucide-react";

import { useStore } from "../../contexts/StoreContext";
import { useBenchmark } from "../../hooks/useBenchmark";

function ComparisonCard({
    title,
    yourValue,
    marketValue,
    difference,
    positive,
}: {
    title: string;
    yourValue: string;
    marketValue: string;
    difference: number;
    positive: boolean;
}) {
    return (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

            <div className="flex items-center justify-between">

                <h2 className="text-xl font-semibold text-white">
                    {title}
                </h2>

                {positive ? (
                    <TrendingUp
                        className="text-emerald-400"
                        size={24}
                    />
                ) : (
                    <TrendingDown
                        className="text-red-400"
                        size={24}
                    />
                )}

            </div>

            <div className="mt-8 grid grid-cols-2 gap-8">

                <div>

                    <p className="text-sm text-slate-400">
                        Your Store
                    </p>

                    <h3 className="mt-2 text-3xl font-bold text-white">
                        {yourValue}
                    </h3>

                </div>

                <div>

                    <p className="text-sm text-slate-400">
                        Market Average
                    </p>

                    <h3 className="mt-2 text-3xl font-bold text-white">
                        {marketValue}
                    </h3>

                </div>

            </div>

            <div className="mt-8">

                <span
                    className={`rounded-full px-4 py-2 text-sm font-semibold ${
                        positive
                            ? "bg-emerald-500/20 text-emerald-400"
                            : "bg-red-500/20 text-red-400"
                    }`}
                >
                    {difference >= 0 ? "+" : ""}
                    {difference.toFixed(1)}%
                </span>

            </div>

        </div>
    );
}

export default function OverallComparison() {

    const { selectedStore } = useStore();

    const {
        data,
        isLoading,
    } = useBenchmark(
        selectedStore?.id
    );

    if (isLoading) {
        return (
            <div className="grid gap-6 lg:grid-cols-2">

                <div className="h-64 animate-pulse rounded-2xl bg-slate-900" />

                <div className="h-64 animate-pulse rounded-2xl bg-slate-900" />

            </div>
        );
    }

    if (!data) {
        return null;
    }

    if (data.stores_compared === 0) {
        return (
            <div className="rounded-2xl border border-amber-500/20 bg-amber-500/10 p-8">

                <h2 className="text-2xl font-bold text-amber-400">
                    Benchmark Comparison Unavailable
                </h2>

                <p className="mt-3 text-slate-300">
                    There are no comparable stores in your locality yet.
                    Add more stores with the same business category to
                    unlock revenue and profit comparisons.
                </p>

            </div>
        );
    }

    return (

        <section className="grid gap-6 lg:grid-cols-2">

            <ComparisonCard
                title="Revenue Comparison"
                yourValue={`₹${Number(
                    data.overall.your_revenue
                ).toLocaleString()}`}
                marketValue={`₹${Number(
                    data.overall.market_revenue
                ).toLocaleString()}`}
                difference={
                    data.overall
                        .revenue_difference_percent
                }
                positive={
                    data.overall
                        .revenue_difference_percent >= 0
                }
            />

            <ComparisonCard
                title="Profit Comparison"
                yourValue={`₹${Number(
                    data.overall.your_profit
                ).toLocaleString()}`}
                marketValue={`₹${Number(
                    data.overall.market_profit
                ).toLocaleString()}`}
                difference={
                    data.overall
                        .profit_difference_percent
                }
                positive={
                    data.overall
                        .profit_difference_percent >= 0
                }
            />

        </section>

    );
}