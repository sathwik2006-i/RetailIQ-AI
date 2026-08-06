import PageHeader from "../../components/common/PageHeader";

import RevenueOverview from "../../components/analytics/RevenueOverview";
import RevenueTrend from "../../components/analytics/RevenueTrend";
import CategorySalesChart from "../../components/analytics/CategorySalesChart";
import ExpenseBreakdown from "../../components/analytics/ExpenseBreakdown";
import CustomerInsights from "../../components/analytics/CustomerInsights";
import ProductInsights from "../../components/analytics/ProductInsights";

export default function Analytics() {
    return (
        <main className="mx-auto max-w-[1700px] space-y-8 pb-10">

            <PageHeader />

            <section className="rounded-2xl border border-slate-800 bg-slate-900 p-8">

                <h1 className="text-4xl font-bold text-white">
                    Analytics
                </h1>

                <p className="mt-2 max-w-3xl text-slate-400">
                    Explore sales, revenue, customer behaviour and product
                    performance through detailed business analytics.
                </p>

            </section>

            <RevenueOverview />

            <RevenueTrend />

            {/* Category Sales & Expense Breakdown */}

            <div className="grid gap-6 lg:grid-cols-2">

                <CategorySalesChart />

                <ExpenseBreakdown />

            </div>

            {/* Customer Insights & Product Insights */}

            <div className="grid gap-6 lg:grid-cols-2">

                <CustomerInsights />

                <ProductInsights />

            </div>

        </main>
    );
}