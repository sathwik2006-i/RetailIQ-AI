import {
    DollarSign,
    Wallet,
    TrendingUp,
    PiggyBank,
} from "lucide-react";

import StatCard from "./StatCard";

import { useDashboard } from "../../hooks/useDashboard";
import { useStore } from "../../contexts/StoreContext";

const currencyFormatter = new Intl.NumberFormat(
    "en-IN",
    {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    }
);

export default function KPISection() {
    const { selectedStore } = useStore();

    const {
        data,
        isLoading,
        isError,
    } = useDashboard(selectedStore?.id);

    if (isLoading) {
        return (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                {[1, 2, 3, 4].map((item) => (
                    <div
                        key={item}
                        className="h-36 animate-pulse rounded-2xl border border-slate-800 bg-slate-900"
                    />
                ))}
            </div>
        );
    }

    if (isError || !data) {
        return (
            <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-6 text-red-300">
                Unable to load dashboard metrics.
            </div>
        );
    }

    const metrics = [
        {
            title: "Revenue",
            value: currencyFormatter.format(
                Number(data.total_revenue)
            ),
            change: "Total Revenue",
            positive: true,
            icon: DollarSign,
        },
        {
            title: "Expenses",
            value: currencyFormatter.format(
                Number(data.total_expense)
            ),
            change: "Total Expenses",
            positive: false,
            icon: Wallet,
        },
        {
            title: "Profit",
            value: currencyFormatter.format(
                Number(data.net_profit)
            ),
            change:
                Number(data.net_profit) >= 0
                    ? "Net Profit"
                    : "Net Loss",
            positive:
                Number(data.net_profit) >= 0,
            icon: TrendingUp,
        },
        {
            title: "Cash Balance",
            value: currencyFormatter.format(
                Number(data.cash_balance)
            ),
            change: "Available Cash",
            positive: true,
            icon: PiggyBank,
        },
    ];

    return (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {metrics.map((metric) => (
                <StatCard
                    key={metric.title}
                    title={metric.title}
                    value={metric.value}
                    change={metric.change}
                    positive={metric.positive}
                    icon={metric.icon}
                />
            ))}
        </div>
    );
}