from __future__ import annotations

from datetime import date
from decimal import Decimal
from uuid import UUID

from sqlalchemy import func
from sqlalchemy.orm import Session

from app.analytics.schemas import (
    CategorySales,
    DailyRevenue,
    DailySalesPoint,
    ExpenseCategory,
    FastMovingProduct,
    ProductRevenue,
    SlowMovingProduct,
    CustomerInsightsResponse,
    TopCustomer,
)
from app.analytics.utils import classify_expense
from app.product.models import Product
from app.retail_sales.models import Sale
from app.sales.enums import TransactionType
from app.sales.models import FinancialTransaction


class AnalyticsRepository:

    def __init__(
        self,
        db: Session,
    ):
        self.db = db

    def get_dashboard(
        self,
        store_id: UUID,
    ) -> dict:

        revenue = (
            self.db.query(
                func.coalesce(
                    func.sum(FinancialTransaction.amount),
                    0,
                )
            )
            .filter(
                FinancialTransaction.store_id == store_id,
                FinancialTransaction.transaction_type
                == TransactionType.CREDIT,
            )
            .scalar()
        )

        expense = (
            self.db.query(
                func.coalesce(
                    func.sum(FinancialTransaction.amount),
                    0,
                )
            )
            .filter(
                FinancialTransaction.store_id == store_id,
                FinancialTransaction.transaction_type
                == TransactionType.DEBIT,
            )
            .scalar()
        )

        transaction_count = (
            self.db.query(FinancialTransaction)
            .filter(
                FinancialTransaction.store_id == store_id,
            )
            .count()
        )

        latest_balance = (
            self.db.query(
                FinancialTransaction.balance,
            )
            .filter(
                FinancialTransaction.store_id == store_id,
            )
            .order_by(
                FinancialTransaction.transaction_date.desc(),
                FinancialTransaction.id.desc(),
            )
            .limit(1)
            .scalar()
        )

        today = date.today()

        today_revenue = (
            self.db.query(
                func.coalesce(
                    func.sum(FinancialTransaction.amount),
                    0,
                )
            )
            .filter(
                FinancialTransaction.store_id == store_id,
                FinancialTransaction.transaction_type
                == TransactionType.CREDIT,
                FinancialTransaction.transaction_date == today,
            )
            .scalar()
        )

        today_expense = (
            self.db.query(
                func.coalesce(
                    func.sum(FinancialTransaction.amount),
                    0,
                )
            )
            .filter(
                FinancialTransaction.store_id == store_id,
                FinancialTransaction.transaction_type
                == TransactionType.DEBIT,
                FinancialTransaction.transaction_date == today,
            )
            .scalar()
        )
        customer_data = self.get_customer_insights(store_id)
        return {
            "total_revenue": Decimal(revenue),
            "total_expense": Decimal(expense),
            "net_profit": Decimal(revenue) - Decimal(expense),
            "cash_balance": (
                Decimal(latest_balance)
                if latest_balance is not None
                else Decimal("0")
            ),
            "total_transactions": transaction_count,
            "today_revenue": Decimal(today_revenue),
            "today_expense": Decimal(today_expense),
            "new_customers": customer_data["new_customers"],
            "returning_customers": customer_data["returning_customers"],
        }

    def get_revenue_analytics(
        self,
        store_id: UUID,
    ) -> dict:

        revenue_rows = (
            self.db.query(
                FinancialTransaction.transaction_date,
                func.sum(FinancialTransaction.amount),
            )
            .filter(
                FinancialTransaction.store_id == store_id,
                FinancialTransaction.transaction_type
                == TransactionType.CREDIT,
            )
            .group_by(
                FinancialTransaction.transaction_date,
            )
            .order_by(
                FinancialTransaction.transaction_date,
            )
            .all()
        )

        daily_revenue: list[DailyRevenue] = []

        monthly_total = Decimal("0")

        for transaction_date, amount in revenue_rows:

            amount = Decimal(amount)

            monthly_total += amount

            daily_revenue.append(
                DailyRevenue(
                    date=transaction_date,
                    amount=amount,
                )
            )

        average_daily_revenue = (
            monthly_total / Decimal(len(daily_revenue))
            if daily_revenue
            else Decimal("0")
        )

        return {
            "daily_revenue": daily_revenue,
            "monthly_total": monthly_total,
            "average_daily_revenue": average_daily_revenue,
        }

    def get_expense_analytics(
        self,
        store_id: UUID,
    ) -> dict:

        expense_rows = (
            self.db.query(
                FinancialTransaction.description,
                FinancialTransaction.amount,
            )
            .filter(
                FinancialTransaction.store_id == store_id,
                FinancialTransaction.transaction_type
                == TransactionType.DEBIT,
            )
            .all()
        )

        category_totals: dict[str, Decimal] = {}

        total_expense = Decimal("0")

        for description, amount in expense_rows:

            amount = Decimal(amount)

            category = classify_expense(description)

            category_totals[category] = (
                category_totals.get(category, Decimal("0"))
                + amount
            )

            total_expense += amount

        categories = [
            ExpenseCategory(
                category=category,
                amount=amount,
            )
            for category, amount in sorted(
                category_totals.items(),
                key=lambda item: item[1],
                reverse=True,
            )
        ]

        return {
            "categories": categories,
            "total_expense": total_expense,
        }

    def get_fast_moving_products(
        self,
        store_id: UUID,
    ) -> list[FastMovingProduct]:

        rows = (
            self.db.query(
                Product.name,
                func.sum(Sale.quantity).label("quantity_sold"),
            )
            .join(
                Sale,
                Sale.product_id == Product.id,
            )
            .filter(
                Sale.store_id == store_id,
            )
            .group_by(
                Product.name,
            )
            .order_by(
                func.sum(Sale.quantity).desc(),
            )
            .limit(5)
            .all()
        )

        return [
            FastMovingProduct(
                product=name,
                quantity_sold=int(quantity),
            )
            for name, quantity in rows
        ]

    def get_slow_moving_products(
        self,
        store_id: UUID,
    ) -> list[SlowMovingProduct]:

        rows = (
            self.db.query(
                Product.name,
                func.sum(Sale.quantity).label("quantity_sold"),
            )
            .join(
                Sale,
                Sale.product_id == Product.id,
            )
            .filter(
                Sale.store_id == store_id,
            )
            .group_by(
                Product.name,
            )
            .order_by(
                func.sum(Sale.quantity).asc(),
            )
            .limit(5)
            .all()
        )

        return [
            SlowMovingProduct(
                product=name,
                quantity_sold=int(quantity),
            )
            for name, quantity in rows
        ]

    def get_daily_sales(
        self,
        store_id: UUID,
    ) -> list[DailySalesPoint]:

        rows = (
            self.db.query(
                Sale.sale_date,
                func.sum(Sale.quantity),
            )
            .filter(
                Sale.store_id == store_id,
            )
            .group_by(
                Sale.sale_date,
            )
            .order_by(
                Sale.sale_date,
            )
            .all()
        )

        return [
            DailySalesPoint(
                date=sale_date,
                quantity_sold=int(quantity),
            )
            for sale_date, quantity in rows
        ]

    def get_category_sales(
        self,
        store_id: UUID,
    ) -> list[CategorySales]:

        rows = (
            self.db.query(
                Product.category,
                func.sum(Sale.quantity),
            )
            .join(
                Sale,
                Sale.product_id == Product.id,
            )
            .filter(
                Sale.store_id == store_id,
            )
            .group_by(
                Product.category,
            )
            .order_by(
                func.sum(Sale.quantity).desc(),
            )
            .all()
        )

        return [
            CategorySales(
                category=category,
                quantity_sold=int(quantity),
            )
            for category, quantity in rows
        ]

    def get_product_performance(
        self,
        store_id: UUID,
    ) -> list[ProductRevenue]:

        rows = (
            self.db.query(
                Product.name,
                func.sum(Sale.quantity),
                func.sum(
                    Sale.quantity * Sale.selling_price
                ),
            )
            .join(
                Sale,
                Sale.product_id == Product.id,
            )
            .filter(
                Sale.store_id == store_id,
            )
            .group_by(
                Product.name,
            )
            .order_by(
                func.sum(
                    Sale.quantity * Sale.selling_price
                ).desc(),
            )
            .all()
        )

        return [
            ProductRevenue(
                product=name,
                quantity_sold=int(quantity),
                revenue=Decimal(revenue),
            )
            for name, quantity, revenue in rows
        ]

    def get_customer_insights(
        self,
        store_id: UUID,
    ) -> dict:

        rows = (
            self.db.query(
                FinancialTransaction.customer_reference,
                func.count(FinancialTransaction.id).label("transactions"),
                func.sum(FinancialTransaction.amount).label("total_spent"),
            )
            .filter(
                FinancialTransaction.store_id == store_id,
                FinancialTransaction.transaction_type == TransactionType.CREDIT,
                FinancialTransaction.customer_reference.isnot(None),
                FinancialTransaction.customer_reference != "",
            )
            .group_by(
                FinancialTransaction.customer_reference,
            )
            .all()
        )

        total_customers = len(rows)

        new_customers = sum(
            1 for _, transactions, _ in rows
            if transactions == 1
    )

        returning_customers = sum(
            1 for _, transactions, _ in rows
            if transactions > 1
        )

        top_customers = sorted(
            rows,
            key=lambda x: x[2],
            reverse=True,
        )[:5]

        return {
            "total_customers": total_customers,
            "new_customers": new_customers,
            "returning_customers": returning_customers,
            "top_customers": [
                TopCustomer(
                    customer_reference=customer,
                    transactions=int(transactions),
                    total_spent=Decimal(total_spent),
                )
                for customer, transactions, total_spent in top_customers
        ],
    }

    