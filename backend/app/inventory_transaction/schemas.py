from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict

from app.inventory_transaction.models import TransactionType


class InventoryTransactionCreate(BaseModel):
    inventory_id: UUID
    transaction_type: TransactionType
    quantity: int
    notes: str | None = None


class InventoryTransactionResponse(BaseModel):
    id: UUID
    inventory_id: UUID
    transaction_type: TransactionType
    quantity: int
    notes: str | None
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(
        from_attributes=True,
    )