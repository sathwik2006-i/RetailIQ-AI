from decimal import Decimal
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field


class ProductCreate(BaseModel):
    store_id: UUID

    name: str = Field(
        min_length=2,
        max_length=150,
    )

    sku: str = Field(
        min_length=2,
        max_length=100,
    )

    barcode: str | None = Field(
        default=None,
        max_length=100,
    )

    category: str = Field(
        min_length=2,
        max_length=100,
    )

    brand: str = Field(
        min_length=2,
        max_length=100,
    )

    description: str | None = Field(
        default=None,
        max_length=500,
    )

    cost_price: Decimal = Field(
        gt=0,
        decimal_places=2,
    )

    selling_price: Decimal = Field(
        gt=0,
        decimal_places=2,
    )


class ProductUpdate(BaseModel):
    name: str | None = Field(
        default=None,
        min_length=2,
        max_length=150,
    )

    sku: str | None = Field(
        default=None,
        min_length=2,
        max_length=100,
    )

    barcode: str | None = Field(
        default=None,
        max_length=100,
    )

    category: str | None = Field(
        default=None,
        min_length=2,
        max_length=100,
    )

    brand: str | None = Field(
        default=None,
        min_length=2,
        max_length=100,
    )

    description: str | None = Field(
        default=None,
        max_length=500,
    )

    cost_price: Decimal | None = Field(
        default=None,
        gt=0,
        decimal_places=2,
    )

    selling_price: Decimal | None = Field(
        default=None,
        gt=0,
        decimal_places=2,
    )

    is_active: bool | None = None


class ProductResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    store_id: UUID

    name: str
    sku: str
    barcode: str | None

    category: str
    brand: str
    description: str | None

    cost_price: Decimal
    selling_price: Decimal

    is_active: bool