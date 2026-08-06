from __future__ import annotations

from datetime import date, datetime
from decimal import Decimal
from uuid import UUID

from pydantic import BaseModel, ConfigDict

from app.sales.enums import (
    SourceType,
    UploadStatus,
    TransactionType,
)


class StatementUploadBase(BaseModel):
    store_id: UUID
    file_name: str
    source_type: SourceType


class StatementUploadResponse(StatementUploadBase):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    upload_status: UploadStatus
    transaction_count: int
    total_credit: Decimal
    total_debit: Decimal
    created_at: datetime
    updated_at: datetime


class FinancialTransactionResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    statement_upload_id: UUID
    store_id: UUID
    transaction_date: date
    description: str
    amount: Decimal
    transaction_type: TransactionType
    balance: Decimal | None
    customer_reference: str | None
    created_at: datetime
    updated_at: datetime


class UploadSummaryResponse(BaseModel):
    upload_id: UUID
    message: str
    transactions_imported: int
    total_credit: Decimal
    total_debit: Decimal