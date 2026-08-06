from __future__ import annotations
from typing import TYPE_CHECKING

import uuid
from decimal import Decimal
from datetime import date

from sqlalchemy import Date, ForeignKey, Integer, Numeric, String
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import Enum as SQLEnum

from app.db.base import Base
from app.db.mixins import TimestampMixin
from app.sales.enums import (
    SourceType,
    UploadStatus,
    TransactionType,
)

if TYPE_CHECKING:
    from app.store.models import Store


class StatementUpload(TimestampMixin, Base):
    __tablename__ = "statement_uploads"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4,
    )

    store_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("stores.id"),
        nullable=False,
    )

    file_name: Mapped[str] = mapped_column(
        String(255),
        nullable=False,
    )

    source_type: Mapped[SourceType] = mapped_column(
        SQLEnum(SourceType, name="source_type"),
        nullable=False,
    )

    upload_status: Mapped[UploadStatus] = mapped_column(
        SQLEnum(UploadStatus, name="upload_status"),
        nullable=False,
        default=UploadStatus.UPLOADED,
    )

    transaction_count: Mapped[int] = mapped_column(
        Integer,
        default=0,
        nullable=False,
    )

    total_credit: Mapped[Decimal] = mapped_column(
        Numeric(12, 2),
        default=0,
        nullable=False,
    )

    total_debit: Mapped[Decimal] = mapped_column(
        Numeric(12, 2),
        default=0,
        nullable=False,
    )

    store: Mapped["Store"] = relationship(
        "Store",
        back_populates="statement_uploads",
    )

    transactions: Mapped[list["FinancialTransaction"]] = relationship(
        "FinancialTransaction",
        back_populates="statement_upload",
        cascade="all, delete-orphan",
    )


class FinancialTransaction(TimestampMixin, Base):
    __tablename__ = "financial_transactions"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4,
    )

    statement_upload_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("statement_uploads.id"),
        nullable=False,
    )

    store_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("stores.id"),
        nullable=False,
    )

    transaction_date: Mapped[date] = mapped_column(
        Date,
        nullable=False,
    )

    description: Mapped[str] = mapped_column(
        String(500),
        nullable=False,
    )

    amount: Mapped[Decimal] = mapped_column(
        Numeric(12, 2),
        nullable=False,
    )

    transaction_type: Mapped[TransactionType] = mapped_column(
        SQLEnum(TransactionType, name="transaction_type"),
        nullable=False,
    )

    balance: Mapped[Decimal | None] = mapped_column(
        Numeric(12, 2),
        nullable=True,
    )

    customer_reference: Mapped[str | None] = mapped_column(
        String(255),
        nullable=True,
    )

    statement_upload: Mapped["StatementUpload"] = relationship(
        "StatementUpload",
        back_populates="transactions",
    )

    store: Mapped["Store"] = relationship(
        "Store",
        back_populates="financial_transactions",
    )