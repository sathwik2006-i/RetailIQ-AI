import {
    Lightbulb,
    TrendingUp,
} from "lucide-react";

import { useBenchmark } from "../../hooks/useBenchmark";
import { useStore } from "../../contexts/StoreContext";

export default function MarketOpportunities() {

    const { selectedStore } = useStore();

    const {
        data,
        isLoading,
        isError,
    } = useBenchmark(selectedStore?.id);

    if (isLoading) {
        return (
            <div className="h-64 animate-pulse rounded-2xl bg-slate-900" />
        );
    }

    if (isError || !data) {
        return null;
    }

    return (

        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

            <div className="mb-6 flex items-center gap-3">

                <Lightbulb
                    className="text-yellow-400"
                    size={28}
                />

                <div>

                    <h2 className="text-2xl font-bold text-white">
                        Market Opportunities
                    </h2>

                    <p className="text-slate-400">
                        AI-generated opportunities based on benchmark analysis
                    </p>

                </div>

            </div>

            {data.market_opportunities.length === 0 ? (

                <div className="rounded-xl border border-slate-700 bg-slate-800 p-6 text-center">

                    <TrendingUp
                        className="mx-auto mb-4 text-slate-500"
                        size={40}
                    />

                    <h3 className="text-lg font-semibold text-white">
                        No Market Opportunities Available
                    </h3>

                    <p className="mt-2 text-slate-400">
                        We couldn't identify any market opportunities yet.
                        Add more stores or benchmark data to unlock AI insights.
                    </p>

                </div>

            ) : (

                <div className="grid gap-4 md:grid-cols-2">

                    {data.market_opportunities.map(
                        (
                            opportunity,
                            index
                        ) => (

                            <div
                                key={index}
                                className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-5 transition-all duration-200 hover:border-emerald-400 hover:shadow-lg hover:shadow-emerald-500/10"
                            >

                                <div className="flex items-start gap-3">

                                    <div className="mt-1">

                                        <Lightbulb
                                            className="text-yellow-400"
                                            size={20}
                                        />

                                    </div>

                                    <p className="leading-7 text-slate-200">
                                        {opportunity}
                                    </p>

                                </div>

                            </div>

                        )
                    )}

                </div>

            )}

        </section>

    );
}