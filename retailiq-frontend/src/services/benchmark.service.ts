import api from "./api";

export interface BenchmarkOverall {
    your_revenue: string;
    market_revenue: string;

    your_profit: string;
    market_profit: string;

    revenue_difference_percent: number;
    profit_difference_percent: number;
}

export interface BenchmarkProduct {
    product: string;

    your_quantity: number;
    market_quantity: number;

    your_revenue: string;
    market_revenue: string;

    your_profit: string;
    market_profit: string;

    your_margin: string;
    market_margin: string;

    quantity_difference_percent: number;
    revenue_difference_percent: number;
    profit_difference_percent: number;

    margin_difference_percent: number;

    status: string;

    recommendation: string;
}

export interface BenchmarkResponse {
    benchmark_score: number;

    confidence: string;

    stores_compared: number;

    comparison_scope: string;

    locality: string;

    business_category: string;

    message: string;

    overall: BenchmarkOverall;

    products: BenchmarkProduct[];

    market_opportunities: string[];
}

export async function getBenchmark(
    storeId: string
): Promise<BenchmarkResponse> {

    const response = await api.get(
        `/benchmark/${storeId}`
    );

    return response.data;
}