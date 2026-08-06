import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

import { useStore } from "../../contexts/StoreContext";
import { useExpenses } from "../../hooks/useExpenses";

const COLORS = [
    "#10b981",
    "#3b82f6",
    "#f59e0b",
    "#8b5cf6",
    "#ef4444",
    "#06b6d4",
];

const currency = new Intl.NumberFormat(
    "en-IN",
    {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    }
);

export default function ExpenseBreakdown() {

    const { selectedStore } = useStore();

    const {
        data,
        isLoading,
        isError,
    } = useExpenses(
        selectedStore?.id
    );

    if (isLoading) {
        return (
            <div className="h-[380px] animate-pulse rounded-2xl bg-slate-900" />
        );
    }

    if (isError || !data) {
        return (
            <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-6 text-red-300">
                Unable to load expenses.
            </div>
        );
    }

    const chartData = data.categories.map(
        (item) => ({
            name: item.category,
            value: Number(item.amount),
        })
    );

    return (

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

            <div className="mb-6 flex items-center justify-between">

                <div>

                    <h2 className="text-xl font-bold text-white">
                        Expense Breakdown
                    </h2>

                    <p className="text-sm text-slate-400">
                        Total Expenses
                    </p>

                </div>

                <p className="text-xl font-bold text-red-400">
                    {currency.format(
                        Number(data.total_expense)
                    )}
                </p>

            </div>

            <ResponsiveContainer
                width="100%"
                height={280}
            >

                <PieChart>

                    <Pie
                        data={chartData}
                        dataKey="value"
                        nameKey="name"
                        innerRadius={70}
                        outerRadius={100}
                        paddingAngle={3}
                    >

                        {chartData.map(
                            (_, index) => (

                                <Cell
                                    key={index}
                                    fill={
                                        COLORS[
                                            index %
                                            COLORS.length
                                        ]
                                    }
                                />

                            )
                        )}

                    </Pie>

                    <Tooltip
                        formatter={(value) =>
                            currency.format(
                                Number(value)
                            )
                        }
                    />

                </PieChart>

            </ResponsiveContainer>

            <div className="mt-6 grid grid-cols-2 gap-3">

                {chartData.map(
                    (item, index) => (

                        <div
                            key={item.name}
                            className="flex items-center gap-3"
                        >

                            <span
                                className="h-3 w-3 rounded-full"
                                style={{
                                    background:
                                        COLORS[
                                            index %
                                            COLORS.length
                                        ],
                                }}
                            />

                            <span className="text-sm text-slate-300">
                                {item.name}
                            </span>

                        </div>

                    )
                )}

            </div>

        </div>

    );
}