from __future__ import annotations

import uuid

from sqlalchemy import Boolean, ForeignKey, String
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base
from app.db.mixins import TimestampMixin
from enum import Enum

from sqlalchemy import Enum as SQLEnum
from typing import TYPE_CHECKING
if TYPE_CHECKING:
    from app.sales.models import StatementUpload, FinancialTransaction


class BusinessCategory(str, Enum):
    SUPERMARKET = "SUPERMARKET"
    GROCERY = "GROCERY"
    PHARMACY = "PHARMACY"
    ELECTRONICS = "ELECTRONICS"
    BAKERY = "BAKERY"
    CLOTHING = "CLOTHING"
    RESTAURANT = "RESTAURANT"
    OTHER = "OTHER"

class Store(TimestampMixin, Base):
    __tablename__ = "stores"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4,
    )

    organization_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("organizations.id"),
        nullable=False,
    )

    name: Mapped[str] = mapped_column(
        String(150),
        nullable=False,
    )
    city: Mapped[str] = mapped_column(
        String(100),
        nullable=False,
    )

    locality: Mapped[str] = mapped_column(
        String(100),
        nullable=False,
    )

    business_category: Mapped[BusinessCategory] = mapped_column(
        SQLEnum(BusinessCategory, name="business_category"),
        nullable=False,
    )

    is_active: Mapped[bool] = mapped_column(
        Boolean,
        default=True,
        nullable=False,
    )

    organization: Mapped["Organization"] = relationship(
        "Organization",
        back_populates="stores",
    )

    products: Mapped[list["Product"]] = relationship(
        "Product",
        back_populates="store",
        cascade="all, delete-orphan",
    )

    statement_uploads: Mapped[list["StatementUpload"]] = relationship(
        "StatementUpload",
        back_populates="store",
        cascade="all, delete-orphan",
    )   

    financial_transactions: Mapped[list["FinancialTransaction"]] = relationship(
        "FinancialTransaction",
        back_populates="store",
        cascade="all, delete-orphan",
    )