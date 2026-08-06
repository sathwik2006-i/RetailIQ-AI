import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
} from "recharts";

import { useRevenue } from "../../hooks/useRevenue";
import { useStore } from "../../contexts/StoreContext";


const currency = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
});

export default function RevenueChart() {
    const { selectedStore } = useStore();

    const {
        data,
        isLoading,
        isError,
    } = useRevenue(selectedStore?.id);

    if (isLoading) {
        return (
            <div className="h-full animate-pulse rounded-2xl border border-slate-800 bg-slate-900 p-6">
                <div className="mb-6 h-6 w-56 rounded bg-slate-800" />

                <div className="mb-8 grid grid-cols-2 gap-4">
                    <div className="h-16 rounded-xl bg-slate-800" />
                    <div className="h-16 rounded-xl bg-slate-800" />
                </div>

                <div className="h-[300px] rounded-xl bg-slate-800" />
            </div>
        );
    }

    if (isError || !data) {
        return (
            <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-6 text-red-300">
                Unable to load revenue analytics.
            </div>
        );
    }

    const chartData = data.daily_revenue.map((item) => ({
        date: new Date(item.date).toLocaleDateString(
            "en-IN",
            {
                day: "2-digit",
                month: "short",
            }
        ),
        revenue: Number(item.amount),
    }));

    return (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

            <div className="mb-8 flex items-center justify-between">

                <div>
                    <h2 className="text-xl font-bold text-white">
                        Revenue Trend
                    </h2>

                    <p className="mt-1 text-sm text-slate-400">
                        Revenue performance over time
                    </p>
                </div>

                <div className="flex gap-6">

                    <div className="text-right">
                        <p className="text-xs uppercase tracking-wide text-slate-500">
                            Monthly Revenue
                        </p>

                        <p className="mt-1 text-xl font-bold text-emerald-400">
                            {currency.format(
                                Number(data.monthly_total)
                            )}
                        </p>
                    </div>

                    <div className="text-right">
                        <p className="text-xs uppercase tracking-wide text-slate-500">
                            Average Daily
                        </p>

                        <p className="mt-1 text-xl font-bold text-white">
                            {currency.format(
                                Number(
                                    data.average_daily_revenue
                                )
                            )}
                        </p>
                    </div>

                </div>

            </div>

            <ResponsiveContainer
                width="100%"
                height={320}
            >
                <LineChart data={chartData}>

                    <CartesianGrid
                        stroke="#1e293b"
                        vertical={false}
                    />

                    <XAxis
                        dataKey="date"
                        tick={{
                            fill: "#94a3b8",
                            fontSize: 12,
                        }}
                        axisLine={false}
                        tickLine={false}
                    />

                    <YAxis
                        tick={{
                            fill: "#94a3b8",
                            fontSize: 12,
                        }}
                        axisLine={false}
                        tickLine={false}
                        tickFormatter={(value) =>
                            `₹${(value / 1000).toFixed(0)}k`
                        }
                    />

                    <Tooltip
                        formatter={(value) => [
                            currency.format(Number(value)),
                            "Revenue",
                        ]}
                        labelStyle={{
                            color: "#0f172a",
                        }}
                    />

                    <Line
                        type="monotone"
                        dataKey="revenue"
                        stroke="#10b981"
                        strokeWidth={3}
                        dot={{
                            r: 4,
                            strokeWidth: 2,
                            fill: "#10b981",
                        }}
                        activeDot={{
                            r: 7,
                        }}
                    />

                </LineChart>
            </ResponsiveContainer>

        </div>
    );
}