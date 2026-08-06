from __future__ import annotations
from uuid import UUID
from sqlalchemy.orm import Session
from app.analytics.repository import AnalyticsRepository
from app.benchmark.repository import BenchmarkRepository
from app.inventory.repository import InventoryRepository


class AIAdvisorRepository:
    def __init__(
        self,
        db: Session,
    ):
        self.db = db
        self.analytics_repository = AnalyticsRepository(db)
        self.benchmark_repository = BenchmarkRepository(db)
        self.inventory_repository = (
            InventoryRepository(db)
        )

    def get_ai_advice(
        self,
        store_id: UUID,
    ) -> dict:
        analytics = (
            self.analytics_repository.get_dashboard(
                store_id
            )
        )
        benchmark = (
            self.benchmark_repository.get_benchmark(
                store_id
            )
        )
        customers = (
            self.analytics_repository.get_customer_insights(
                store_id
            )
        )
        inventory = (
            self.inventory_repository.get_all_by_store(
                store_id
            )
        )
        strengths: list[str] = []
        weaknesses: list[str] = []
        recommendations: list[str] = []

        #
        # Business Health Score
        #
        health = 100

        #
        # Revenue
        #
        if analytics["net_profit"] <= 0:
            health -= 30
            weaknesses.append(
                "Business is operating at a loss."
            )
            recommendations.append(
                "Reduce unnecessary expenses."
            )
        else:
            strengths.append(
                "Business is generating profit."
            )

        #
        # Benchmark
        #
        benchmark_score = benchmark[
            "benchmark_score"
        ]

        if benchmark["stores_compared"] == 0:
            strengths.append(
                "Benchmark comparison is currently unavailable."
            )
            recommendations.append(
                benchmark.get(
                    "message",
                    "Not enough nearby stores to compare against yet.",
                )
            )
        elif benchmark_score >= 85:
            strengths.append(
                "Store performs better than nearby competitors."
            )
        elif benchmark_score >= 70:
            strengths.append(
                "Store performs close to market average."
            )
        else:
            health -= 15
            weaknesses.append(
                "Store performance is below nearby competitors."
            )
            recommendations.append(
                "Improve sales of underperforming products."
            )

        #
        # Customers
        #
        if (
            customers["returning_customers"]
            >= customers["new_customers"]
        ):
            strengths.append(
                "Customer retention is healthy."
            )
        else:
            health -= 10
            weaknesses.append(
                "Returning customers are lower than new customers."
            )
            recommendations.append(
                "Launch customer loyalty offers."
            )

        #
        # Inventory
        #
        low_stock = []
        for item in inventory:
            if item.quantity == 0:
                weaknesses.append(
                    f"{item.product.name} is out of stock."
                )
                recommendations.append(
                    f"Restock {item.product.name} immediately."
                )
            elif item.quantity <= item.reorder_level:
                low_stock.append(
                    item.product.name
                )
        if low_stock:
            health -= min(
                len(low_stock) * 2,
                10,
            )
            weaknesses.append(
                f"{len(low_stock)} products have low stock."
            )
            recommendations.append(
                "Restock low inventory products."
            )
        else:
            strengths.append(
                "Inventory levels are healthy."
            )

        #
        # Clamp, summarize, and return
        #
        health = max(
            0,
            min(
                100,
                health,
            ),
        )

        summary = (
            f"Business health is {health}/100 with a "
            f"benchmark score of {benchmark_score}/100."
        )

        priority = (
            recommendations[0]
            if recommendations
            else "Maintain current business strategy."
        )

        return {
            "business_health": health,
            "benchmark_score": benchmark_score,
            "summary": summary,
            "strengths": strengths,
            "weaknesses": weaknesses,
            "recommendations": recommendations,
            "priority": priority,
        }