import { useBenchmark } from "../../hooks/useBenchmark";
import { useStore } from "../../contexts/StoreContext";

function StatusBadge({
    status,
}: {
    status: string;
}) {
    const colors: Record<string, string> = {
        OUTPERFORMING:
            "bg-emerald-500/20 text-emerald-400",

        ON_TRACK:
            "bg-blue-500/20 text-blue-400",

        UNDERPERFORMING:
            "bg-red-500/20 text-red-400",

        NO_COMPARISON:
            "bg-slate-700 text-slate-300",
    };

    return (
        <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                colors[status] ??
                "bg-slate-700 text-white"
            }`}
        >
            {status.replaceAll("_", " ")}
        </span>
    );
}

export default function ProductBenchmarkTable() {

    const { selectedStore } =
        useStore();

    const {
        data,
        isLoading,
    } = useBenchmark(
        selectedStore?.id
    );

    if (isLoading) {
        return (
            <div className="h-96 animate-pulse rounded-2xl bg-slate-900" />
        );
    }

    if (!data) {
        return null;
    }

    if (data.products.length === 0) {
        return (
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">

                <h2 className="text-2xl font-bold text-white">
                    Product Benchmark
                </h2>

                <p className="mt-4 text-slate-400">
                    No product benchmark data available.
                </p>

            </div>
        );
    }

    return (

        <div className="rounded-2xl border border-slate-800 bg-slate-900">

            <div className="border-b border-slate-800 p-6">

                <h2 className="text-2xl font-bold text-white">
                    Product Benchmark
                </h2>

                <p className="mt-2 text-slate-400">
                    Compare every product against similar stores.
                </p>

            </div>

            <div className="overflow-x-auto">

                <table className="min-w-full">

                    <thead>

                        <tr className="border-b border-slate-800">

                            <th className="px-6 py-4 text-left text-slate-400">
                                Product
                            </th>

                            <th className="px-6 py-4 text-center text-slate-400">
                                Status
                            </th>

                            <th className="px-6 py-4 text-center text-slate-400">
                                Your Qty
                            </th>

                            <th className="px-6 py-4 text-center text-slate-400">
                                Market Qty
                            </th>

                            <th className="px-6 py-4 text-center text-slate-400">
                                Revenue %
                            </th>

                            <th className="px-6 py-4 text-center text-slate-400">
                                Profit %
                            </th>

                            <th className="px-6 py-4 text-left text-slate-400">
                                Recommendation
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {data.products.map(
                            (product) => (

                                <tr
                                    key={product.product}
                                    className="border-b border-slate-800 hover:bg-slate-800/40"
                                >

                                    <td className="px-6 py-5 font-medium text-white">
                                        {product.product}
                                    </td>

                                    <td className="px-6 py-5 text-center">
                                        <StatusBadge
                                            status={
                                                product.status
                                            }
                                        />
                                    </td>

                                    <td className="px-6 py-5 text-center text-slate-300">
                                        {product.your_quantity}
                                    </td>

                                    <td className="px-6 py-5 text-center text-slate-300">
                                        {product.market_quantity}
                                    </td>

                                    <td
                                        className={`px-6 py-5 text-center font-semibold ${
                                            product.revenue_difference_percent >= 0
                                                ? "text-emerald-400"
                                                : "text-red-400"
                                        }`}
                                    >
                                        {product.revenue_difference_percent.toFixed(1)}%
                                    </td>

                                    <td
                                        className={`px-6 py-5 text-center font-semibold ${
                                            product.profit_difference_percent >= 0
                                                ? "text-emerald-400"
                                                : "text-red-400"
                                        }`}
                                    >
                                        {product.profit_difference_percent.toFixed(1)}%
                                    </td>

                                    <td className="px-6 py-5 text-slate-300">
                                        {product.recommendation}
                                    </td>

                                </tr>

                            )
                        )}

                    </tbody>

                </table>

            </div>

        </div>

    );
}