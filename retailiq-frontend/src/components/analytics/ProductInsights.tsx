import {
    TrendingUp,
    TrendingDown,
} from "lucide-react";

import { useStore } from "../../contexts/StoreContext";

import {
    useFastMovingProducts,
    useSlowMovingProducts,
} from "../../hooks/useProductInsights";

export default function ProductInsights() {

    const { selectedStore } = useStore();

    const fast =
        useFastMovingProducts(selectedStore?.id);

    const slow =
        useSlowMovingProducts(selectedStore?.id);

    if (
        fast.isLoading ||
        slow.isLoading
    ) {
        return (
            <div className="h-[420px] animate-pulse rounded-2xl bg-slate-900" />
        );
    }

    if (
        fast.isError ||
        slow.isError
    ) {
        return (
            <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-6 text-red-300">
                Unable to load product insights.
            </div>
        );
    }

    const fastProducts = fast.data ?? [];
    const slowProducts = slow.data ?? [];

    const maxFast = Math.max(
        ...fastProducts.map(
            p => p.quantity_sold
        ),
        1
    );

    const maxSlow = Math.max(
        ...slowProducts.map(
            p => p.quantity_sold
        ),
        1
    );

    return (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

            <h2 className="mb-8 text-xl font-bold text-white">
                Product Insights
            </h2>

            <div className="grid gap-8 lg:grid-cols-2">

                <div>

                    <div className="mb-5 flex items-center gap-2">

                        <TrendingUp className="text-emerald-400" />

                        <h3 className="font-semibold text-white">
                            Fast Moving
                        </h3>

                    </div>

                    <div className="space-y-5">

                        {fastProducts.map(product => (

                            <div key={product.product}>

                                <div className="mb-2 flex justify-between">

                                    <span className="text-slate-300">
                                        {product.product}
                                    </span>

                                    <span className="font-semibold text-white">
                                        {product.quantity_sold}
                                    </span>

                                </div>

                                <div className="h-2 rounded-full bg-slate-800">

                                    <div
                                        className="h-2 rounded-full bg-emerald-400"
                                        style={{
                                            width: `${(product.quantity_sold / maxFast) * 100}%`,
                                        }}
                                    />

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

                <div>

                    <div className="mb-5 flex items-center gap-2">

                        <TrendingDown className="text-red-400" />

                        <h3 className="font-semibold text-white">
                            Slow Moving
                        </h3>

                    </div>

                    <div className="space-y-5">

                        {slowProducts.map(product => (

                            <div key={product.product}>

                                <div className="mb-2 flex justify-between">

                                    <span className="text-slate-300">
                                        {product.product}
                                    </span>

                                    <span className="font-semibold text-white">
                                        {product.quantity_sold}
                                    </span>

                                </div>

                                <div className="h-2 rounded-full bg-slate-800">

                                    <div
                                        className="h-2 rounded-full bg-red-400"
                                        style={{
                                            width: `${(product.quantity_sold / maxSlow) * 100}%`,
                                        }}
                                    />

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            </div>

        </div>
    );
}