import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
} from "recharts";

import { useStore } from "../../contexts/StoreContext";
import { useCategorySales } from "../../hooks/useCategorySales";

export default function CategorySalesChart() {

    const { selectedStore } = useStore();

    const {
        data,
        isLoading,
        isError,
    } = useCategorySales(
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
                Unable to load category sales.
            </div>
        );
    }

    return (

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

            <h2 className="mb-6 text-xl font-bold text-white">
                Category Sales
            </h2>

            <ResponsiveContainer
                width="100%"
                height={300}
            >

                <BarChart
                    data={data}
                >

                    <CartesianGrid
                        stroke="#1e293b"
                        vertical={false}
                    />

                    <XAxis
                        dataKey="category"
                    />

                    <YAxis />

                    <Tooltip />

                    <Bar
                        dataKey="quantity_sold"
                        radius={[8, 8, 0, 0]}
                        fill="#10b981"
                    />

                </BarChart>

            </ResponsiveContainer>

        </div>

    );
}