import { useMemo } from "react";

import PageHeader from "../../components/common/PageHeader";
import FinancialCards from "../../components/financials/FinancialCards";
import FinancialCharts from "../../components/financials/FinancialCharts";
import SalesUploadCard from "../../components/financials/SalesUploadCard";
import { useStore } from "../../contexts/StoreContext";
import { useRetailSales } from "../../hooks/useRetailSales";
import FinancialStatementUploadCard from "../../components/financials/FinancialStatementUploadCard";

export default function Financials() {

    const { selectedStore } = useStore();

    const {

        data: sales,

        isLoading,

        isError,

    } = useRetailSales(
        selectedStore?.id
    );

    const financials = useMemo(() => {

        if (!sales) {

            return {

                revenue: 0,

                cost: 0,

                profit: 0,

                margin: 0,

                chartData: [],

            };

        }

        let revenue = 0;

        let cost = 0;

        const revenueMap = new Map<
            string,
            number
        >();

        sales.forEach((sale) => {

            const saleRevenue =
                Number(
                    sale.selling_price
                ) *
                sale.quantity;

            const saleCost =
                Number(
                    sale.cost_price
                ) *
                sale.quantity;

            revenue += saleRevenue;

            cost += saleCost;

            const date =
                sale.sale_date;

            revenueMap.set(

                date,

                (
                    revenueMap.get(
                        date
                    ) ?? 0
                ) + saleRevenue

            );

        });

        const profit =
            revenue - cost;

        const margin =
            revenue === 0
                ? 0
                : (profit / revenue) * 100;

        const chartData =

            Array.from(

            revenueMap.entries()

            )

            .sort(

                (a, b) =>

                a[0].localeCompare(b[0])

            )

        .map(

            ([date, revenue]) => ({

                date,

                revenue,

            })

        );

        return {

            revenue,

            cost,

            profit,

            margin,

            chartData,

        };

    }, [sales]);

    if (isLoading) {

        return (

            <main className="mx-auto max-w-[1700px] space-y-8 pb-10">

                <PageHeader />

                <div className="rounded-2xl bg-slate-900 p-8 text-white">

                    Loading financials...

                </div>

            </main>

        );

    }

    if (isError) {

        return (

            <main className="mx-auto max-w-[1700px] space-y-8 pb-10">

                <PageHeader />

                <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-8 text-red-300">

                    Unable to load financial data.

                </div>

            </main>

        );

    }

    return (

        <main className="mx-auto max-w-[1700px] space-y-8 pb-10">

            <PageHeader />

            <section className="rounded-2xl border border-slate-800 bg-slate-900 p-8">

                <h1 className="text-4xl font-bold text-white">

                    Financials

                </h1>

                <p className="mt-2 text-slate-400">

                    Revenue, profit and business performance.

                </p>

            </section>
            <SalesUploadCard />
            <FinancialStatementUploadCard />
            <FinancialCards

                revenue={
                    financials.revenue
                }

                cost={
                    financials.cost
                }

                profit={
                    financials.profit
                }

                margin={
                    financials.margin
                }

            />

            <FinancialCharts

                data={
                    financials.chartData
                }

            />

        </main>

    );

}