import { useMemo } from "react";

import PageHeader from "../../components/common/PageHeader";

import AIInsightCards from "../../components/ai/AIInsightCards";
import AIRecommendations from "../../components/ai/AIRecommendations";

import { useStore } from "../../contexts/StoreContext";
import { useRetailSales } from "../../hooks/useRetailSales";
import { useProducts } from "../../hooks/useProducts";

export default function AIAdvisor() {

    const { selectedStore } = useStore();

    const {
        data: sales,
        isLoading,
        isError,
    } = useRetailSales(
        selectedStore?.id
    );

    const {
        data: products,
    } = useProducts(
        selectedStore?.id
    );

    const ai = useMemo(() => {

        if (!sales || !products) {

            return {

                revenue: 0,

                profit: 0,

                margin: 0,

                healthScore: 0,

                topProduct: "-",

                recommendations: [],

            };

        }

        let revenue = 0;

        let cost = 0;

        const productSales = new Map<
            string,
            number
        >();

        sales.forEach((sale) => {

            revenue +=
                Number(sale.selling_price) *
                sale.quantity;

            cost +=
                Number(sale.cost_price) *
                sale.quantity;

            productSales.set(

                sale.product_id,

                (
                    productSales.get(
                        sale.product_id
                    ) ?? 0
                ) + sale.quantity

            );

        });

        const profit =
            revenue - cost;

        const margin =
            revenue === 0
                ? 0
                : (profit / revenue) * 100;

        let topProduct =
            "-";

        let maxSales = 0;

        productSales.forEach(

            (qty, productId) => {

                if (qty > maxSales) {

                    maxSales = qty;

                    const product =
                        products.find(

                            (p) =>

                                p.id ===
                                productId

                        );

                    topProduct =
                        product?.name ??
                        "-";

                }

            }

        );

        let healthScore = 5;

        if (margin > 20)
            healthScore += 2;

        if (revenue > 50000)
            healthScore += 2;

        if (products.length >= 10)
            healthScore += 1;

        healthScore =
            Math.min(
                healthScore,
                10
            );

        const recommendations: string[] =
            [];

        if (margin > 20) {

            recommendations.push(

                "Excellent profit margin. Maintain current pricing strategy."

            );

        } else {

            recommendations.push(

                "Consider improving pricing or reducing procurement costs."

            );

        }

        if (topProduct !== "-") {

            recommendations.push(

                `Top selling product is ${topProduct}. Consider increasing inventory.`

            );

        }

        if (products.length < 5) {

            recommendations.push(

                "Expand your product catalogue to improve customer choice."

            );

        }

        if (revenue > 100000) {

            recommendations.push(

                "Revenue is growing well. Consider opening another store."

            );

        }

        recommendations.push(

            "Review slow-moving products every week."

        );

        recommendations.push(

            "Upload sales data regularly for more accurate AI insights."

        );

        return {

            revenue,

            profit,

            margin,

            healthScore,

            topProduct,

            recommendations,

        };

    }, [

        sales,

        products,

    ]);

    if (isLoading) {

        return (

            <div className="p-8 text-white">

                Loading AI...

            </div>

        );

    }

    if (isError) {

        return (

            <div className="p-8 text-red-400">

                Failed to load AI insights.

            </div>

        );

    }

    return (

        <main className="mx-auto max-w-[1700px] space-y-8 pb-10">

            <PageHeader />

            <section className="rounded-2xl border border-slate-800 bg-slate-900 p-8">

                <h1 className="text-4xl font-bold text-white">

                    AI Advisor

                </h1>

                <p className="mt-2 text-slate-400">

                    Smart business insights generated from your sales and financial data.

                </p>

            </section>

            <AIInsightCards

                revenue={ai.revenue}

                profit={ai.profit}

                margin={ai.margin}

                topProduct={ai.topProduct}

                healthScore={ai.healthScore}

            />

            <AIRecommendations

                recommendations={

                    ai.recommendations

                }

            />

        </main>

    );

}