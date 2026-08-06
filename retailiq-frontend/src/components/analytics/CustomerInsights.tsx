import {
    Users,
    UserPlus,
    Repeat,
    Crown,
} from "lucide-react";

import { useStore } from "../../contexts/StoreContext";
import { useCustomerInsights } from "../../hooks/useCustomerInsights";

const currency = new Intl.NumberFormat(
    "en-IN",
    {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    }
);

export default function CustomerInsights() {

    const { selectedStore } = useStore();

    const {
        data,
        isLoading,
        isError,
    } = useCustomerInsights(selectedStore?.id);

    if (isLoading) {
        return (
            <div className="h-[420px] animate-pulse rounded-2xl bg-slate-900" />
        );
    }

    if (isError || !data) {
        return (
            <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-6 text-red-300">
                Unable to load customer insights.
            </div>
        );
    }

    return (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

            <h2 className="mb-6 text-xl font-bold text-white">
                Customer Insights
            </h2>

            <div className="grid grid-cols-3 gap-4">

                <div className="rounded-xl bg-slate-800 p-4 text-center">
                    <Users className="mx-auto text-sky-400" />
                    <p className="mt-2 text-sm text-slate-400">
                        Total
                    </p>
                    <p className="text-2xl font-bold text-white">
                        {data.total_customers}
                    </p>
                </div>

                <div className="rounded-xl bg-slate-800 p-4 text-center">
                    <UserPlus className="mx-auto text-emerald-400" />
                    <p className="mt-2 text-sm text-slate-400">
                        New
                    </p>
                    <p className="text-2xl font-bold text-white">
                        {data.new_customers}
                    </p>
                </div>

                <div className="rounded-xl bg-slate-800 p-4 text-center">
                    <Repeat className="mx-auto text-yellow-400" />
                    <p className="mt-2 text-sm text-slate-400">
                        Returning
                    </p>
                    <p className="text-2xl font-bold text-white">
                        {data.returning_customers}
                    </p>
                </div>

            </div>

            <div className="mt-8">

                <h3 className="mb-4 flex items-center gap-2 font-semibold text-white">

                    <Crown
                        size={18}
                        className="text-yellow-400"
                    />

                    Top Customers

                </h3>

                <div className="space-y-4">

                    {data.top_customers.map((customer) => (

                        <div
                            key={customer.customer_reference}
                            className="flex items-center justify-between rounded-xl bg-slate-800 p-4"
                        >

                            <div>

                                <p className="font-medium text-white">
                                    {customer.customer_reference}
                                </p>

                                <p className="text-sm text-slate-400">
                                    {customer.transactions} transactions
                                </p>

                            </div>

                            <span className="font-semibold text-emerald-400">
                                {currency.format(
                                    Number(customer.total_spent)
                                )}
                            </span>

                        </div>

                    ))}

                </div>

            </div>

        </div>
    );
}