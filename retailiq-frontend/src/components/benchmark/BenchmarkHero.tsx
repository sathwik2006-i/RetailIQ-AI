import {
    Award,
    MapPin,
    Store,
    ShieldCheck,
} from "lucide-react";

import { useBenchmark } from "../../hooks/useBenchmark";
import { useStore } from "../../contexts/StoreContext";

export default function BenchmarkHero() {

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
        return (
            <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-6 text-red-300">
                Unable to load benchmark data.
            </div>
        );
    }

    return (

        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-8">

            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

                <div>

                    <div className="mb-3 flex items-center gap-3">

                        <Award
                            className="text-emerald-400"
                            size={34}
                        />

                        <h2 className="text-3xl font-bold text-white">
                            Benchmark Score
                        </h2>

                    </div>

                    <p className="max-w-3xl leading-7 text-slate-400">
                        {data.message}
                    </p>

                </div>

                <div className="text-center">

                    <h1 className="text-6xl font-extrabold text-emerald-400">
                        {data.benchmark_score}
                    </h1>

                    <p className="mt-2 text-slate-400">
                        out of 100
                    </p>

                </div>

            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-4">

                <div className="rounded-xl bg-slate-800 p-5">

                    <ShieldCheck
                        className="mb-3 text-emerald-400"
                    />

                    <p className="text-sm text-slate-400">
                        Confidence
                    </p>

                    <p className="mt-1 font-semibold text-white">
                        {data.confidence}
                    </p>

                </div>

                <div className="rounded-xl bg-slate-800 p-5">

                    <Store
                        className="mb-3 text-cyan-400"
                    />

                    <p className="text-sm text-slate-400">
                        Stores Compared
                    </p>

                    <p className="mt-1 font-semibold text-white">
                        {data.stores_compared}
                    </p>

                </div>

                <div className="rounded-xl bg-slate-800 p-5">

                    <MapPin
                        className="mb-3 text-violet-400"
                    />

                    <p className="text-sm text-slate-400">
                        Locality
                    </p>

                    <p className="mt-1 font-semibold text-white">
                        {data.locality}
                    </p>

                </div>

                <div className="rounded-xl bg-slate-800 p-5">

                    <Award
                        className="mb-3 text-yellow-400"
                    />

                    <p className="text-sm text-slate-400">
                        Business Category
                    </p>

                    <p className="mt-1 font-semibold text-white">
                        {data.business_category}
                    </p>

                </div>

            </div>

        </section>

    );
}