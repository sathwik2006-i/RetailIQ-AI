from __future__ import annotations

from decimal import Decimal
from pathlib import Path
from uuid import UUID

from sqlalchemy.orm import Session

from app.sales.enums import (
    SourceType,
    TransactionType,
    UploadStatus,
)
from app.sales.models import (
    StatementUpload,
    FinancialTransaction,
)
from app.sales.parser import SalesParser
from app.sales.repository import SalesRepository


class SalesService:

    def __init__(self, db: Session):
        self.db = db
        self.repository = SalesRepository(db)
        self.parser = SalesParser()

    def upload_statement(
        self,
        store_id: UUID,
        file_path: str | Path,
    ) -> StatementUpload:

        upload = StatementUpload(
            store_id=store_id,
            file_name=Path(file_path).name,
            source_type=self._detect_source(file_path),
            upload_status=UploadStatus.PROCESSING,
        )

        upload = self.repository.create_statement_upload(upload)

        try:
            parsed_transactions = self.parser.parse(file_path)

            total_credit = Decimal("0")
            total_debit = Decimal("0")

            transactions: list[FinancialTransaction] = []

            for tx in parsed_transactions:

                transaction = FinancialTransaction(
                    statement_upload_id=upload.id,
                    store_id=store_id,
                    transaction_date=tx["transaction_date"],
                    description=tx["description"],
                    amount=tx["amount"],
                    transaction_type=tx["transaction_type"],
                    balance=tx["balance"],
                    customer_reference=tx["customer_reference"],
                )

                transactions.append(transaction)

                if tx["transaction_type"] == TransactionType.CREDIT:
                    total_credit += tx["amount"]
                else:
                    total_debit += tx["amount"]

            self.repository.bulk_create_transactions(transactions)

            upload.transaction_count = len(transactions)
            upload.total_credit = total_credit
            upload.total_debit = total_debit
            upload.upload_status = UploadStatus.COMPLETED

            self.db.commit()
            self.db.refresh(upload)

            return upload

        except Exception:
            self.db.rollback()

            upload.upload_status = UploadStatus.FAILED

            self.db.add(upload)
            self.db.commit()

            raise

    def _detect_source(self, file_path: str | Path) -> SourceType:
        extension = Path(file_path).suffix.lower()

        if extension == ".csv":
            return SourceType.CSV

        if extension in [".xlsx", ".xls"]:
            return SourceType.EXCEL

        raise ValueError("Unsupported file format.")