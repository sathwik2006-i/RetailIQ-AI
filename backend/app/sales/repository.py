from __future__ import annotations

from uuid import UUID

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.sales.enums import UploadStatus
from app.sales.models import (
    FinancialTransaction,
    StatementUpload,
)


class SalesRepository:

    def __init__(self, db: Session):
        self.db = db

    def create_statement_upload(
        self,
        upload: StatementUpload,
    ) -> StatementUpload:
        self.db.add(upload)
        self.db.flush()
        self.db.refresh(upload)
        return upload

    def bulk_create_transactions(
        self,
        transactions: list[FinancialTransaction],
    ) -> None:
        self.db.add_all(transactions)
        self.db.flush()

    def update_upload_status(
        self,
        upload: StatementUpload,
        status: UploadStatus,
    ) -> StatementUpload:
        upload.upload_status = status
        self.db.flush()
        self.db.refresh(upload)
        return upload

    def get_upload_by_id(
        self,
        upload_id: UUID,
    ) -> StatementUpload | None:
        result = self.db.execute(
            select(StatementUpload).where(
                StatementUpload.id == upload_id
            )
        )

        return result.scalar_one_or_none()

    def get_uploads_by_store(
        self,
        store_id: UUID,
    ) -> list[StatementUpload]:
        result = self.db.execute(
            select(StatementUpload).where(
                StatementUpload.store_id == store_id
            )
        )

        return list(result.scalars().all())

    def get_transactions_by_upload(
        self,
        upload_id: UUID,
    ) -> list[FinancialTransaction]:
        result = self.db.execute(
            select(FinancialTransaction).where(
                FinancialTransaction.statement_upload_id == upload_id
            )
        )

        return list(result.scalars().all())