from decimal import Decimal

from pydantic import BaseModel


class BenchmarkOverall(BaseModel):
    your_revenue: Decimal
    market_revenue: Decimal

    your_profit: Decimal
    market_profit: Decimal

    revenue_difference_percent: float
    profit_difference_percent: float


class BenchmarkProduct(BaseModel):
    product: str

    your_quantity: int
    market_quantity: int

    your_revenue: Decimal
    market_revenue: Decimal

    your_profit: Decimal
    market_profit: Decimal

    your_margin: Decimal
    market_margin: Decimal
    margin_difference_percent: float

    quantity_difference_percent: float
    revenue_difference_percent: float
    profit_difference_percent: float

    status: str

    recommendation: str


class BenchmarkResponse(BaseModel):
    benchmark_score: int

    confidence: str

    stores_compared: int

    comparison_scope: str

    locality: str

    business_category: str

    message: str

    overall: BenchmarkOverall

    products: list[BenchmarkProduct]

    market_opportunities: list[str]