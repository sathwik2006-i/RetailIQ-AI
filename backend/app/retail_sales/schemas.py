from __future__ import annotations

from datetime import date, datetime
from decimal import Decimal
from uuid import UUID

from pydantic import BaseModel


class SaleCreate(BaseModel):
    product_id: UUID
    quantity: int
    sale_date: date


class SaleResponse(BaseModel):
    id: UUID
    store_id: UUID
    product_id: UUID
    product_name: str
    quantity: int
    cost_price: Decimal
    selling_price: Decimal
    sale_date: date
    created_at: datetime
    updated_at: datetime

    model_config = {
        "from_attributes": True,
    }


class SalesUploadResponse(BaseModel):
    sales_processed: int
    inventory_updated: int
    missing_products: list[str]
    out_of_stock: list[str]
    failed_rows: int