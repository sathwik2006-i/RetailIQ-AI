import api from "./api";

export interface DashboardResponse {
    total_revenue: string;
    total_expense: string;
    net_profit: string;
    cash_balance: string;

    total_transactions: number;

    today_revenue: string;
    today_expense: string;

    new_customers: number;
    returning_customers: number;
}
export interface DailyRevenue {
    date: string;
    amount: string;
}

export interface RevenueAnalyticsResponse {
    daily_revenue: DailyRevenue[];
    monthly_total: string;
    average_daily_revenue: string;
}
export interface ProductRevenue {
    product: string;
    quantity_sold: number;
    revenue: string;
}
export interface DailyRevenue {
    date: string;
    amount: string;
}
export interface CategorySales {
    category: string;
    quantity_sold: number;
}
export interface ExpenseCategory {
    category: string;
    amount: string;
}

export interface ExpenseAnalyticsResponse {
    categories: ExpenseCategory[];
    total_expense: string;
}
export interface TopCustomer {
    customer_reference: string;
    transactions: number;
    total_spent: string;
}

export interface CustomerInsightsResponse {
    total_customers: number;
    new_customers: number;
    returning_customers: number;
    top_customers: TopCustomer[];
}
export interface FastMovingProduct {
    product: string;
    quantity_sold: number;
}

export interface SlowMovingProduct {
    product: string;
    quantity_sold: number;
}


export async function getDashboard(
    storeId: string
): Promise<DashboardResponse> {

    const response =
        await api.get(
            `/analytics/dashboard/${storeId}`
        );
        console.log(response.data);

    return response.data;
}

export async function getRevenueAnalytics(
    storeId: string
): Promise<RevenueAnalyticsResponse> {

    const response =
        await api.get(
            `/analytics/revenue/${storeId}`
        );

    return response.data;
}
export async function getTopProducts(
    storeId: string
): Promise<ProductRevenue[]> {

    const response = await api.get(
        `/analytics/product-performance/${storeId}`
    );

    return response.data;
}
export async function getCategorySales(
    storeId: string
): Promise<CategorySales[]> {

    const response = await api.get(
        `/analytics/category-sales/${storeId}`
    );

    return response.data;
}
export async function getExpenseAnalytics(
    storeId: string
): Promise<ExpenseAnalyticsResponse> {

    const response = await api.get(
        `/analytics/expenses/${storeId}`
    );

    return response.data;
}
export async function getCustomerInsights(
    storeId: string
): Promise<CustomerInsightsResponse> {

    const response = await api.get(
        `/analytics/customer-insights/${storeId}`
    );

    return response.data;
}

export async function getFastMovingProducts(
    storeId: string
): Promise<FastMovingProduct[]> {

    const response = await api.get(
        `/analytics/fast-moving-products/${storeId}`
    );

    return response.data;
}

export async function getSlowMovingProducts(
    storeId: string
): Promise<SlowMovingProduct[]> {

    const response = await api.get(
        `/analytics/slow-moving-products/${storeId}`
    );

    return response.data;
}