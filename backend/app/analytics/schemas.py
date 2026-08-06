from datetime import date
from decimal import Decimal

from pydantic import BaseModel


class DashboardResponse(BaseModel):
    total_revenue: Decimal
    total_expense: Decimal
    net_profit: Decimal
    cash_balance: Decimal

    total_transactions: int

    today_revenue: Decimal
    today_expense: Decimal

    new_customers: int
    returning_customers: int


class DailyRevenue(BaseModel):
    date: date
    amount: Decimal


class RevenueAnalyticsResponse(BaseModel):
    daily_revenue: list[DailyRevenue]
    monthly_total: Decimal
    average_daily_revenue: Decimal


class ExpenseCategory(BaseModel):
    category: str
    amount: Decimal


class ExpenseAnalyticsResponse(BaseModel):
    categories: list[ExpenseCategory]
    total_expense: Decimal


# -----------------------------
# Sales Analytics Schemas
# -----------------------------

class FastMovingProduct(BaseModel):
    product: str
    quantity_sold: int


class DailySales(BaseModel):
    date: str
    quantity_sold: int


class CategorySales(BaseModel):
    category: str
    quantity_sold: int


class ProductPerformance(BaseModel):
    product: str
    quantity_sold: int
    revenue: Decimal

class SlowMovingProduct(BaseModel):
    product: str
    quantity_sold: int


class DailySalesPoint(BaseModel):
    date: date
    quantity_sold: int


class ProductRevenue(BaseModel):
    product: str
    quantity_sold: int
    revenue: Decimal

class TopCustomer(BaseModel):
    customer_reference: str
    transactions: int
    total_spent: Decimal


class CustomerInsightsResponse(BaseModel):
    total_customers: int
    new_customers: int
    returning_customers: int
    top_customers: list[TopCustomer]