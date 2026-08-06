import {
    ArrowUpRight,
    ArrowDownRight,
    ShoppingCart,
    UserPlus,
    Users,
} from "lucide-react";

import { useDashboard } from "../../hooks/useDashboard";
import { useStore } from "../../contexts/StoreContext";

const currency = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
});

export default function TodaySnapshot() {
    const { selectedStore } = useStore();

    const {
        data,
        isLoading,
        isError,
    } = useDashboard(selectedStore?.id);

    if (isLoading) {
        return (
            <div className="animate-pulse rounded-2xl border border-slate-800 bg-slate-900 p-6 h-full" />
        );
    }

    if (isError || !data) {
        return (
            <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-6 text-red-300">
                Unable to load today's business summary.
            </div>
        );
    }

    const stats = [
        {
            title: "Today's Revenue",
            value: currency.format(
                Number(data.today_revenue)
            ),
            icon: ArrowUpRight,
            color: "text-emerald-400",
        },
        {
            title: "Today's Expense",
            value: currency.format(
                Number(data.today_expense)
            ),
            icon: ArrowDownRight,
            color: "text-red-400",
        },
        {
            title: "Transactions",
            value: data.total_transactions,
            icon: ShoppingCart,
            color: "text-sky-400",
        },
        {
            title: "New Customers",
            value: data.new_customers,
            icon: UserPlus,
            color: "text-yellow-400",
        },
        {
            title: "Returning Customers",
            value: data.returning_customers,
            icon: Users,
            color: "text-violet-400",
        },
    ];

    return (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 h-full">

            <h2 className="mb-6 text-xl font-bold text-white">
                Today's Business
            </h2>

            <div className="space-y-5">

                {stats.map((item) => {
                    const Icon = item.icon;

                    return (
                        <div
                            key={item.title}
                            className="flex items-center justify-between"
                        >
                            <div className="flex items-center gap-3">

                                <Icon
                                    size={20}
                                    className={item.color}
                                />

                                <span className="text-slate-400">
                                    {item.title}
                                </span>

                            </div>

                            <span className="font-semibold text-white">
                                {item.value}
                            </span>

                        </div>
                    );
                })}

            </div>

        </div>
    );
}