from __future__ import annotations

from uuid import UUID

from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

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
from app.analytics.service import AnalyticsService
from app.auth.dependencies import get_current_user
from app.auth.models import User
from app.db.session import get_db

router = APIRouter(
    prefix="/analytics",
    tags=["Analytics"],
)


@router.get(
    "/dashboard/{store_id}",
    response_model=DashboardResponse,
    status_code=status.HTTP_200_OK,
)
def get_dashboard(
    store_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    service = AnalyticsService(db)

    return service.get_dashboard(
        current_user=current_user,
        store_id=store_id,
    )


@router.get(
    "/revenue/{store_id}",
    response_model=RevenueAnalyticsResponse,
    status_code=status.HTTP_200_OK,
)
def get_revenue_analytics(
    store_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    service = AnalyticsService(db)

    return service.get_revenue_analytics(
        current_user=current_user,
        store_id=store_id,
    )


@router.get(
    "/expenses/{store_id}",
    response_model=ExpenseAnalyticsResponse,
    status_code=status.HTTP_200_OK,
)
def get_expense_analytics(
    store_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    service = AnalyticsService(db)

    return service.get_expense_analytics(
        current_user=current_user,
        store_id=store_id,
    )


@router.get(
    "/fast-moving-products/{store_id}",
    response_model=list[FastMovingProduct],
    status_code=status.HTTP_200_OK,
)
def get_fast_moving_products(
    store_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    service = AnalyticsService(db)

    return service.get_fast_moving_products(
        current_user=current_user,
        store_id=store_id,
    )

@router.get(
    "/customer-insights/{store_id}",
    response_model=CustomerInsightsResponse,
    status_code=status.HTTP_200_OK,
)
def get_customer_insights(
    store_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    service = AnalyticsService(db)

    return service.get_customer_insights(
        current_user=current_user,
        store_id=store_id,
    )

@router.get(
    "/slow-moving-products/{store_id}",
    response_model=list[SlowMovingProduct],
    status_code=status.HTTP_200_OK,
)
def get_slow_moving_products(
    store_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    service = AnalyticsService(db)

    return service.get_slow_moving_products(
        current_user=current_user,
        store_id=store_id,
    )

@router.get(
    "/daily-sales/{store_id}",
    response_model=list[DailySalesPoint],
    status_code=status.HTTP_200_OK,
)
def get_daily_sales(
    store_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    service = AnalyticsService(db)

    return service.get_daily_sales(
        current_user=current_user,
        store_id=store_id,
    )

@router.get(
    "/category-sales/{store_id}",
    response_model=list[CategorySales],
    status_code=status.HTTP_200_OK,
)
def get_category_sales(
    store_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    service = AnalyticsService(db)

    return service.get_category_sales(
        current_user=current_user,
        store_id=store_id,
    )

@router.get(
    "/product-performance/{store_id}",
    response_model=list[ProductRevenue],
    status_code=status.HTTP_200_OK,
)
def get_product_performance(
    store_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    service = AnalyticsService(db)

    return service.get_product_performance(
        current_user=current_user,
        store_id=store_id,
    )