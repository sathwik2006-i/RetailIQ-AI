from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field


class InventoryCreate(BaseModel):
    product_id: UUID
    quantity: int = Field(ge=0)
    reserved_quantity: int = Field(default=0, ge=0)
    reorder_level: int = Field(default=10, ge=0)


class InventoryUpdate(BaseModel):
    quantity: int | None = Field(default=None, ge=0)
    reserved_quantity: int | None = Field(default=None, ge=0)
    reorder_level: int | None = Field(default=None, ge=0)
    is_active: bool | None = None


class InventoryResponse(BaseModel):
    id: UUID
    product_id: UUID
    quantity: int
    reserved_quantity: int
    reorder_level: int
    is_active: bool

    model_config = ConfigDict(from_attributes=True)