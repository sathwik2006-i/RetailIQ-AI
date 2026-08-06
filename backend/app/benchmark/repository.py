from __future__ import annotations

from uuid import UUID

from sqlalchemy.orm import Session
from sqlalchemy import func

from app.store.models import Store
from app.product.models import Product
from app.retail_sales.models import Sale
from decimal import Decimal

from app.benchmark.schemas import BenchmarkProduct



class BenchmarkRepository:

    def __init__(
        self,
        db: Session,
    ):
        self.db = db

    def _normalize_product_name(
        self,
        name: str,
    ) -> str:
        """
        Normalize product names for comparison.
        Example:
            Rice
            rice
             RICE
        =>
            RICE
        """
        return " ".join(
            name.strip().upper().split()
        )

    def _confidence(
        self,
        stores_compared: int,
    ) -> str:

        if stores_compared >= 10:
            return "HIGH"

        if stores_compared >= 5:
            return "MEDIUM"

        if stores_compared >= 1:
            return "LOW"

        return "NONE"

    def get_similar_stores(
        self,
        store_id: UUID,
    ) -> tuple[list[Store], str]:

        current_store = (
            self.db.query(Store)
            .filter(
                Store.id == store_id,
            )
            .first()
        )

        if current_store is None:
            return [], "NONE"

        #
        # Priority 1
        # Same locality
        #

        locality_stores = (
            self.db.query(Store)
            .filter(
                Store.id != store_id,
                Store.locality == current_store.locality,
                Store.business_category
                == current_store.business_category,
            )
            .all()
        )

        if len(locality_stores) >= 5:
            return (
                locality_stores,
                "LOCALITY",
            )

        #
        # Priority 2
        # Same city
        #

        city_stores = (
            self.db.query(Store)
            .filter(
                Store.id != store_id,
                Store.city == current_store.city,
                Store.business_category
                == current_store.business_category,
            )
            .all()
        )

        return (
            city_stores,
            "CITY",
        )

    def _get_store_ids(
        self,
        stores: list[Store],
    ) -> list[UUID]:

        return [
            store.id
            for store in stores
        ]

    def get_product_benchmarks(
        self,
        store_id: UUID,
    ) -> list[BenchmarkProduct]:

        similar_stores, _ = self.get_similar_stores(
            store_id
        )

        if not similar_stores:
            return []

        similar_store_ids = self._get_store_ids(
            similar_stores
        )

        #
        # Fetch all products of current store
        #

        current_products = (
            self.db.query(Product)
            .filter(
                Product.store_id == store_id,
            )
            .all()
        )

        benchmarks: list[BenchmarkProduct] = []

        for product in current_products:

            normalized_name = self._normalize_product_name(
                product.name
            )

            #
            # Current Store Sales
            #

            current_sales = (
                self.db.query(
                    func.coalesce(
                        func.sum(Sale.quantity),
                        0,
                    ),
                )
                .filter(
                    Sale.store_id == store_id,
                    Sale.product_id == product.id,
                )
                .scalar()
            )

            current_quantity = int(current_sales)

            your_revenue = (
                Decimal(current_quantity)
                * Decimal(product.selling_price)
            )

            your_profit = (
                Decimal(current_quantity)
                * (
                    Decimal(product.selling_price)
                    - Decimal(product.cost_price)
                )
            )

            if your_revenue > 0:
                your_margin = (
                    your_profit / your_revenue
                ) * Decimal("100")
            else:
                your_margin = Decimal("0")

            #
            # Market Products
            #

            market_products = (
                self.db.query(Product)
                .filter(
                    Product.store_id.in_(
                        similar_store_ids
                    ),
                )
                .all()
            )

            matching_products = [
                p
                for p in market_products
                if self._normalize_product_name(
                    p.name
                )
                == normalized_name
            ]

            if not matching_products:

                benchmarks.append(
                    BenchmarkProduct(
                        product=product.name,
                        your_quantity=current_quantity,
                        market_quantity=0,
                        your_revenue=your_revenue,
                        market_revenue=Decimal("0"),
                        your_profit=your_profit,
                        market_profit=Decimal("0"),
                        your_margin=round(
                            your_margin,
                            2,
                        ),
                        market_margin=Decimal("0"),
                        margin_difference_percent=0,
                        quantity_difference_percent=0,
                        revenue_difference_percent=0,
                        profit_difference_percent=0,
                        status="NO_COMPARISON",
                        recommendation=(
                            "No comparable data available."
                        ),
                    )
                )

                continue

            market_quantity = 0
            market_revenue = Decimal("0")
            market_profit = Decimal("0")

            for market_product in matching_products:

                qty = (
                    self.db.query(
                        func.coalesce(
                            func.sum(
                                Sale.quantity
                            ),
                            0,
                        )
                    )
                    .filter(
                        Sale.store_id
                        == market_product.store_id,
                        Sale.product_id
                        == market_product.id,
                    )
                    .scalar()
                )

                qty = int(qty)

                market_quantity += qty

                market_revenue += (
                    Decimal(qty)
                    * Decimal(
                        market_product.selling_price
                    )
                )

                market_profit += (
                    Decimal(qty)
                    * (
                        Decimal(
                            market_product.selling_price
                        )
                        - Decimal(
                            market_product.cost_price
                        )
                    )
                )

            store_count = len(
                matching_products
            )

            market_quantity //= store_count

            market_revenue /= Decimal(
                store_count
            )

            market_profit /= Decimal(
                store_count
            )

            #
            # Margin Calculation
            #

            if market_revenue > 0:
                market_margin = (
                    market_profit / market_revenue
                ) * Decimal("100")
            else:
                market_margin = Decimal("0")

            if market_margin > 0:
                margin_diff = (
                    (
                        your_margin
                        - market_margin
                    )
                    / market_margin
                ) * Decimal("100")
            else:
                margin_diff = Decimal("0")

            #
            # Difference %
            #

            if market_quantity > 0:
                qty_diff = (
                    (
                        current_quantity
                        - market_quantity
                    )
                    / market_quantity
                ) * 100
            else:
                qty_diff = 0

            if market_revenue > 0:
                revenue_diff = (
                    (
                        your_revenue
                        - market_revenue
                    )
                    / market_revenue
                ) * 100
            else:
                revenue_diff = 0

            if market_profit > 0:
                profit_diff = (
                    (
                        your_profit
                        - market_profit
                    )
                    / market_profit
                ) * 100
            else:
                profit_diff = 0

            #
            # Intelligent Recommendation Engine
            #

            if (
                qty_diff < -20
                and revenue_diff < -15
            ):

                status = "UNDERPERFORMING"

                recommendation = (
                    "Increase promotions and improve product visibility."
                )

            elif (
                qty_diff < -10
                and profit_diff > 10
            ):

                status = "ON_TRACK"

                recommendation = (
                    "Premium pricing is working. Increase sales volume without reducing price."
                )

            elif (
                revenue_diff < -15
                and profit_diff < -15
            ):

                status = "UNDERPERFORMING"

                recommendation = (
                    "Review pricing strategy and supplier costs."
                )

            elif (
                profit_diff > 20
            ):

                status = "OUTPERFORMING"

                recommendation = (
                    "Excellent profitability. Maintain current pricing strategy."
                )

            else:

                status = "ON_TRACK"

                recommendation = (
                    "Performance is stable. Continue monitoring."
                )

            benchmarks.append(
                BenchmarkProduct(
                    product=product.name,
                    your_quantity=current_quantity,
                    market_quantity=market_quantity,
                    your_revenue=your_revenue,
                    market_revenue=market_revenue,
                    your_profit=your_profit,
                    market_profit=market_profit,
                    your_margin=round(
                        your_margin,
                        2,
                    ),
                    market_margin=round(
                        market_margin,
                        2,
                    ),
                    margin_difference_percent=round(
                        float(margin_diff),
                        2,
                    ),
                    quantity_difference_percent=round(
                        qty_diff,
                        2,
                    ),
                    revenue_difference_percent=round(
                        revenue_diff,
                        2,
                    ),
                    profit_difference_percent=round(
                        profit_diff,
                        2,
                    ),
                    status=status,
                    recommendation=recommendation,
                )
            )

        return benchmarks

    def calculate_score(
        self,
        benchmarks: list[BenchmarkProduct],
    ) -> int:

        valid_products = [
            product
            for product in benchmarks
            if product.status != "NO_COMPARISON"
        ]

        if not valid_products:
            return 0

        total_score = 0

        for product in valid_products:

            quantity_score = max(
                0,
                100 - abs(
                    product.quantity_difference_percent
                ),
            )

            revenue_score = max(
                0,
                100 - abs(
                    product.revenue_difference_percent
                ),
            )

            profit_score = max(
                0,
                100 - abs(
                    product.profit_difference_percent
                ),
            )

            score = (
                quantity_score * 0.30
                + revenue_score * 0.35
                + profit_score * 0.35
            )

            total_score += score

        return round(
            total_score / len(valid_products)
        )

    def get_market_opportunities(
        self,
        benchmarks: list[BenchmarkProduct],
    ) -> list[str]:

        opportunities = []

        for product in benchmarks:

            if (
                product.status == "UNDERPERFORMING"
                and product.quantity_difference_percent <= -20
            ):
                opportunities.append(
                    product.product
                )

        return opportunities

    def get_benchmark(
        self,
        store_id: UUID,
    ) -> dict:

        current_store = (
            self.db.query(Store)
            .filter(
                Store.id == store_id,
            )
            .first()
        )

        if current_store is None:
            return {
                "benchmark_score": 0,
                "message": "Store not found.",
                "confidence": "NONE",
                "stores_compared": 0,
                "comparison_scope": "NONE",
                "locality": "",
                "business_category": "",
                "overall": {
                    "your_revenue": Decimal("0"),
                    "market_revenue": Decimal("0"),
                    "your_profit": Decimal("0"),
                    "market_profit": Decimal("0"),
                    "revenue_difference_percent": 0,
                    "profit_difference_percent": 0,
                },
                "products": [],
                "market_opportunities": [],
            }

        similar_stores, comparison_scope = (
            self.get_similar_stores(
                store_id
            )
        )

        benchmarks = (
            self.get_product_benchmarks(
                store_id
            )
        )

        benchmark_score = (
            self.calculate_score(
                benchmarks
            )
        )

        opportunities = (
            self.get_market_opportunities(
                benchmarks
            )
        )

        stores_compared = len(
            similar_stores
        )

        confidence = self._confidence(
            stores_compared
        )

        if stores_compared == 0:
            return {
            "benchmark_score": 0,
            "confidence": "NONE",
            "stores_compared": 0,
            "comparison_scope": comparison_scope,
            "locality": current_store.locality,
            "business_category": current_store.business_category.value,
            "message": (
                "No comparable stores found in the same locality "
                "or city. Add more stores to enable benchmarking."
            ),
            "overall": {
                "your_revenue": Decimal("0"),
                "market_revenue": Decimal("0"),
                "your_profit": Decimal("0"),
                "market_profit": Decimal("0"),
                "revenue_difference_percent": 0,
                "profit_difference_percent": 0,
            },
            "products": [],
            "market_opportunities": [
                "Benchmark data unavailable.",
                "Create additional stores in the same business category.",
                "Upload financial and sales data for those stores.",
            ],
        }

        your_revenue = sum(
            product.your_revenue
            for product in benchmarks
        )

        market_revenue = sum(
            product.market_revenue
            for product in benchmarks
        )

        your_profit = sum(
            product.your_profit
            for product in benchmarks
        )

        market_profit = sum(
            product.market_profit
            for product in benchmarks
        )

        revenue_difference = 0

        if market_revenue > 0:
            revenue_difference = round(
                (
                    (
                        your_revenue
                        - market_revenue
                    )
                    / market_revenue
                )
                * 100,
                2,
            )

        profit_difference = 0

        if market_profit > 0:
            profit_difference = round(
                (
                    (
                        your_profit
                        - market_profit
                    )
                    / market_profit
                )
                * 100,
                2,
            )

        return {
            "benchmark_score": benchmark_score,
            "confidence": confidence,
            "stores_compared": stores_compared,
            "comparison_scope": comparison_scope,
            "locality": current_store.locality,
            "business_category": current_store.business_category.value,
            "message": (
                f"Compared against {stores_compared} similar stores."
                ),
            "overall": {
                "your_revenue": your_revenue,
                "market_revenue": market_revenue,
                "your_profit": your_profit,
                "market_profit": market_profit,
                "revenue_difference_percent": revenue_difference,
                "profit_difference_percent": profit_difference,
            },
            "products": benchmarks,
            "market_opportunities": opportunities,
        }