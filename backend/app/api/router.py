from fastapi import APIRouter

from app.auth.router import router as auth_router
from app.organization.router import router as organization_router
from app.store.router import router as store_router
from app.product.router import router as product_router
from app.inventory.router import router as inventory_router
from app.inventory_transaction.router import (
    router as inventory_transaction_router,
)
from app.sales.router import router as sales_router
from app.analytics.router import router as analytics_router
from app.retail_sales.router import router as retail_sales_router
from app.benchmark.router import router as benchmark_router
from app.ai_advisor.router import router as ai_advisor_router
from app.product_upload.router import (
    router as product_upload_router,
)


api_router = APIRouter()
api_router.include_router(sales_router)
api_router.include_router(auth_router)
api_router.include_router(organization_router)
api_router.include_router(store_router)
api_router.include_router(product_router)
api_router.include_router(inventory_router)
api_router.include_router(inventory_transaction_router)
api_router.include_router(analytics_router)
api_router.include_router(retail_sales_router)
api_router.include_router(benchmark_router)
api_router.include_router(ai_advisor_router)
api_router.include_router(product_upload_router)
