import {
    Package,
    TrendingUp,
} from "lucide-react";

import { useStore } from "../../contexts/StoreContext";
import { useTopProducts } from "../../hooks/useTopProducts";

const currency = new Intl.NumberFormat(
    "en-IN",
    {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    }
);

export default function TopProducts() {

    const { selectedStore } = useStore();

    const {
        data,
        isLoading,
        isError,
    } = useTopProducts(
        selectedStore?.id
    );

    if (isLoading) {
        return (
            <div className="h-96 animate-pulse rounded-2xl border border-slate-800 bg-slate-900" />
        );
    }

    if (isError || !data) {
        return (
            <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-6 text-red-300">
                Unable to load top products.
            </div>
        );
    }

    const maxRevenue = Math.max(
        ...data.map((p) => Number(p.revenue)),
        1
    );

    return (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

            <div className="mb-6 flex items-center gap-3">

                <TrendingUp className="text-emerald-400" />

                <h2 className="text-xl font-bold text-white">
                    Top Performing Products
                </h2>

            </div>

            <div className="space-y-6">

                {data.map((product) => {

                    const percentage =
                        (Number(product.revenue) /
                            maxRevenue) *
                        100;

                    return (
                        <div key={product.product}>

                            <div className="mb-2 flex items-center justify-between">

                                <div className="flex items-center gap-3">

                                    <Package
                                        size={18}
                                        className="text-slate-400"
                                    />

                                    <div>

                                        <p className="font-medium text-white">
                                            {product.product}
                                        </p>

                                        <p className="text-sm text-slate-400">
                                            {product.quantity_sold} sold
                                        </p>

                                    </div>

                                </div>

                                <p className="font-bold text-emerald-400">
                                    {currency.format(
                                        Number(
                                            product.revenue
                                        )
                                    )}
                                </p>

                            </div>

                            <div className="h-2 rounded-full bg-slate-800">

                                <div
                                    className="h-2 rounded-full bg-emerald-400 transition-all"
                                    style={{
                                        width: `${percentage}%`,
                                    }}
                                />

                            </div>

                        </div>
                    );
                })}

            </div>

        </div>
    );
}