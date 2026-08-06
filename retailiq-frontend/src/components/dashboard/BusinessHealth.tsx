import {
    BrainCircuit,
    CheckCircle2,
    AlertTriangle,
    Target,
} from "lucide-react";

import { useStore } from "../../contexts/StoreContext";
import { useAIAdvisor } from "../../hooks/useAIAdvisor";

export default function BusinessHealth() {
    const { selectedStore } = useStore();

    const {
        data,
        isLoading,
        isError,
    } = useAIAdvisor(selectedStore?.id);

    if (isLoading) {
        return (
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 animate-pulse">
                <div className="h-8 w-56 rounded bg-slate-700" />
                <div className="mt-6 h-20 rounded bg-slate-800" />
            </div>
        );
    }

    if (isError || !data) {
        return (
            <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-6 text-red-300">
                Unable to load AI insights.
            </div>
        );
    }

    return (
        <div className="rounded-3xl border border-emerald-500/20 bg-gradient-to-r from-emerald-500/10 via-slate-900 to-slate-900 p-8">

            <div className="flex items-start justify-between">

                <div>

                    <div className="flex items-center gap-3">

                        <BrainCircuit className="text-emerald-400" />

                        <h2 className="text-2xl font-bold text-white">
                            AI Business Health
                        </h2>

                    </div>

                    <div className="mt-5 flex items-end gap-2">

                        <span className="text-6xl font-bold text-white">
                            {data.business_health}
                        </span>

                        <span className="pb-2 text-3xl text-emerald-400">
                            /100
                        </span>

                    </div>

                    <div className="mt-4 h-3 w-72 overflow-hidden rounded-full bg-slate-700">

                        <div
                            className="h-full rounded-full bg-emerald-400 transition-all duration-700"
                            style={{
                                width: `${data.business_health}%`,
                            }}
                        />

                    </div>

                </div>

                <div className="rounded-2xl bg-slate-800/70 px-5 py-3">

                    <p className="text-xs uppercase tracking-wider text-slate-400">
                        Benchmark
                    </p>

                    <p className="mt-1 text-3xl font-bold text-white">
                        {data.benchmark_score}
                    </p>

                </div>

            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">

                <div className="rounded-2xl bg-slate-900/50 p-5">

                    <h3 className="mb-3 font-semibold text-white">
                        Executive Summary
                    </h3>

                    <p className="leading-7 text-slate-300">
                        {data.summary}
                    </p>

                    <div className="mt-6 rounded-xl border border-yellow-500/20 bg-yellow-500/10 p-4">

                        <div className="flex items-center gap-2">

                            <Target
                                size={18}
                                className="text-yellow-400"
                            />

                            <span className="font-semibold text-yellow-300">
                                Priority
                            </span>

                        </div>

                        <p className="mt-2 text-slate-200">
                            {data.priority}
                        </p>

                    </div>

                </div>

                <div className="space-y-5">

                    <div className="rounded-2xl bg-slate-900/50 p-5">

                        <h3 className="mb-3 font-semibold text-white">
                            Strengths
                        </h3>

                        <div className="space-y-3">

                            {data.strengths.map((item) => (
                                <div
                                    key={item}
                                    className="flex items-start gap-2"
                                >
                                    <CheckCircle2
                                        size={18}
                                        className="mt-1 text-emerald-400"
                                    />

                                    <p className="text-slate-300">
                                        {item}
                                    </p>
                                </div>
                            ))}

                        </div>

                    </div>

                    <div className="rounded-2xl bg-slate-900/50 p-5">

                        <h3 className="mb-3 font-semibold text-white">
                            Recommendations
                        </h3>

                        <div className="space-y-3">

                            {data.recommendations.map((item) => (
                                <div
                                    key={item}
                                    className="flex items-start gap-2"
                                >
                                    <AlertTriangle
                                        size={18}
                                        className="mt-1 text-yellow-400"
                                    />

                                    <p className="text-slate-300">
                                        {item}
                                    </p>
                                </div>
                            ))}

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}