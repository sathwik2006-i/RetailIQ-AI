from __future__ import annotations

from uuid import UUID

from sqlalchemy.orm import Session

from app.analytics.repository import AnalyticsRepository
from app.analytics.schemas import (
    DashboardResponse,
    ExpenseAnalyticsResponse,
    RevenueAnalyticsResponse,
    FastMovingProduct,
    SlowMovingProduct,
    DailySalesPoint,
    CategorySales,
    ProductRevenue,
    CustomerInsightsResponse,
)
from app.auth.models import User
from app.store.service import StoreService


class AnalyticsService:

    def __init__(self, db: Session):
        self.db = db
        self.repository = AnalyticsRepository(db)
        self.store_service = StoreService(db)

    def get_dashboard(
        self,
        current_user: User,
        store_id: UUID,
    ) -> DashboardResponse:

        self.store_service.get_store(
            current_user=current_user,
            store_id=store_id,
        )

        dashboard = self.repository.get_dashboard(store_id)

        return DashboardResponse.model_validate(dashboard)

    def get_revenue_analytics(
        self,
        current_user: User,
        store_id: UUID,
    ) -> RevenueAnalyticsResponse:

        self.store_service.get_store(
            current_user=current_user,
            store_id=store_id,
        )

        revenue = self.repository.get_revenue_analytics(store_id)

        return RevenueAnalyticsResponse.model_validate(revenue)

    def get_expense_analytics(
        self,
        current_user: User,
        store_id: UUID,
    ) -> ExpenseAnalyticsResponse:

        self.store_service.get_store(
            current_user=current_user,
            store_id=store_id,
        )

        expense = self.repository.get_expense_analytics(store_id)

        return ExpenseAnalyticsResponse.model_validate(expense)

    def get_fast_moving_products(
        self,
        current_user: User,
        store_id: UUID,
    ) -> list[FastMovingProduct]:

        self.store_service.get_store(
            current_user=current_user,
            store_id=store_id,
        )

        return self.repository.get_fast_moving_products(
            store_id
        )

    def get_slow_moving_products(
        self,
        current_user: User,
        store_id: UUID,
    ) -> list[SlowMovingProduct]:

        self.store_service.get_store(
            current_user=current_user,
            store_id=store_id,
        )

        return self.repository.get_slow_moving_products(
            store_id
        )

    def get_daily_sales(
        self,
        current_user: User,
        store_id: UUID,
    ) -> list[DailySalesPoint]:

        self.store_service.get_store(
            current_user=current_user,
            store_id=store_id,
        )

        return self.repository.get_daily_sales(
            store_id
        )

    def get_category_sales(
        self,
        current_user: User,
        store_id: UUID,
    ) -> list[CategorySales]:

        self.store_service.get_store(
            current_user=current_user,
            store_id=store_id,
        )

        return self.repository.get_category_sales(
            store_id
        )

    def get_product_performance(
        self,
        current_user: User,
        store_id: UUID,
    ) -> list[ProductRevenue]:

        self.store_service.get_store(
            current_user=current_user,
            store_id=store_id,
        )

        return self.repository.get_product_performance(
            store_id
        )

    def get_customer_insights(
        self,
        current_user: User,
        store_id: UUID,
    ) -> CustomerInsightsResponse:

        self.store_service.get_store(
            current_user=current_user,
            store_id=store_id,
        )

        insights = self.repository.get_customer_insights(
            store_id
        )

        return CustomerInsightsResponse.model_validate(
            insights
        )

    