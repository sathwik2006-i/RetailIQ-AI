import {
    Brain,
    CheckCircle2,
    AlertTriangle,
    Target,
} from "lucide-react";

import { useAIAdvisor } from "../../hooks/useAIAdvisor";
import { useStore } from "../../contexts/StoreContext";

export default function AIRecommendations() {

    const { selectedStore } = useStore();

    const {
        data,
        isLoading,
        isError,
    } = useAIAdvisor(selectedStore?.id);

    if (isLoading) {
        return (
            <div className="h-full animate-pulse rounded-2xl border border-slate-800 bg-slate-900 p-6" />
        );
    }

    if (isError || !data) {
        return (
            <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-6 text-red-300">
                Unable to load AI recommendations.
            </div>
        );
    }

    return (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

            <div className="mb-6 flex items-center gap-3">

                <Brain className="text-emerald-400" />

                <h2 className="text-xl font-bold text-white">
                    AI Recommendations
                </h2>

            </div>

            <div className="space-y-6">

                <div>
                    <h3 className="mb-2 font-semibold text-white">
                        Executive Summary
                    </h3>

                    <p className="text-sm leading-6 text-slate-400">
                        {data.summary}
                    </p>
                </div>

                <div>

                    <h3 className="mb-3 font-semibold text-white">
                        Recommended Actions
                    </h3>

                    <div className="space-y-3">

                        {data.recommendations.map((item) => (

                            <div
                                key={item}
                                className="flex items-start gap-3"
                            >

                                <Target
                                    size={18}
                                    className="mt-1 text-yellow-400"
                                />

                                <p className="text-sm text-slate-300">
                                    {item}
                                </p>

                            </div>

                        ))}

                    </div>

                </div>

                <div className="grid grid-cols-2 gap-4">

                    <div>

                        <h3 className="mb-2 font-semibold text-white">
                            Strengths
                        </h3>

                        <div className="space-y-2">

                            {data.strengths.map((item) => (

                                <div
                                    key={item}
                                    className="flex gap-2"
                                >

                                    <CheckCircle2
                                        size={16}
                                        className="mt-1 text-emerald-400"
                                    />

                                    <span className="text-sm text-slate-400">
                                        {item}
                                    </span>

                                </div>

                            ))}

                        </div>

                    </div>

                    <div>

                        <h3 className="mb-2 font-semibold text-white">
                            Weaknesses
                        </h3>

                        <div className="space-y-2">

                            {data.weaknesses.map((item) => (

                                <div
                                    key={item}
                                    className="flex gap-2"
                                >

                                    <AlertTriangle
                                        size={16}
                                        className="mt-1 text-red-400"
                                    />

                                    <span className="text-sm text-slate-400">
                                        {item}
                                    </span>

                                </div>

                            ))}

                        </div>

                    </div>

                </div>

                <div className="rounded-xl border border-yellow-500/20 bg-yellow-500/10 p-4">

                    <p className="text-sm font-semibold text-yellow-300">
                        Priority
                    </p>

                    <p className="mt-1 text-sm text-slate-300">
                        {data.priority}
                    </p>

                </div>

            </div>

        </div>
    );
}