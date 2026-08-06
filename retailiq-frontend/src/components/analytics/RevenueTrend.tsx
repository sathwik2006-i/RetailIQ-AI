import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
} from "recharts";

import { useStore } from "../../contexts/StoreContext";
import { useRevenue } from "../../hooks/useRevenue";

const currency = new Intl.NumberFormat(
    "en-IN",
    {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    }
);

export default function RevenueTrend() {

    const { selectedStore } =
        useStore();

    const {
        data,
        isLoading,
        isError,
    } = useRevenue(
        selectedStore?.id
    );

    if (isLoading) {
        return (
            <div className="h-[420px] animate-pulse rounded-2xl bg-slate-900" />
        );
    }

    if (isError || !data) {
        return (
            <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-6 text-red-300">
                Unable to load revenue trend.
            </div>
        );
    }

    const chartData =
        data.daily_revenue.map(
            (item) => ({

                date: new Date(
                    item.date
                ).toLocaleDateString(
                    "en-IN",
                    {
                        day: "2-digit",
                        month: "short",
                    }
                ),

                revenue: Number(
                    item.amount
                ),

            })
        );

    return (

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

            <div className="mb-8 flex items-center justify-between">

                <div>

                    <h2 className="text-xl font-bold text-white">
                        Revenue Trend
                    </h2>

                    <p className="text-sm text-slate-400">
                        Daily revenue performance
                    </p>

                </div>

                <div className="text-right">

                    <p className="text-xs uppercase tracking-wide text-slate-500">
                        Monthly Revenue
                    </p>

                    <p className="text-xl font-bold text-emerald-400">
                        {currency.format(
                            Number(
                                data.monthly_total
                            )
                        )}
                    </p>

                </div>

            </div>

            <ResponsiveContainer
                width="100%"
                height={340}
            >

                <AreaChart
                    data={chartData}
                >

                    <defs>

                        <linearGradient
                            id="revenue"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                        >

                            <stop
                                offset="5%"
                                stopColor="#10b981"
                                stopOpacity={0.4}
                            />

                            <stop
                                offset="95%"
                                stopColor="#10b981"
                                stopOpacity={0}
                            />

                        </linearGradient>

                    </defs>

                    <CartesianGrid
                        stroke="#1e293b"
                        vertical={false}
                    />

                    <XAxis
                        dataKey="date"
                        tickLine={false}
                    />

                    <YAxis
                        tickFormatter={(value) =>
                            `₹${(
                                Number(value) /
                                1000
                            ).toFixed(0)}k`
                        }
                    />

                    <Tooltip
                        formatter={(value) => [
                            currency.format(Number(value)),
                            "Revenue",
                        ]}
                    />

                    <Area
                        type="monotone"
                        dataKey="revenue"
                        stroke="#10b981"
                        strokeWidth={3}
                        fill="url(#revenue)"
                    />

                </AreaChart>

            </ResponsiveContainer>

        </div>

    );
}