from __future__ import annotations

from decimal import Decimal
from pathlib import Path

import pandas as pd

from app.sales.enums import TransactionType


class SalesParser:

    REQUIRED_COLUMNS = {
        "Date",
        "Description",
        "Credit",
        "Debit",
        "Balance",
    }

    def parse(
        self,
        file_path: str | Path,
    ) -> list[dict]:

        file_path = Path(file_path)

        if file_path.suffix.lower() == ".csv":
            df = pd.read_csv(file_path)

        elif file_path.suffix.lower() in {".xlsx", ".xls"}:
            df = pd.read_excel(file_path)

        else:
            raise ValueError("Unsupported file format.")

        self._validate_columns(df)

        # Add Customer Reference column if it doesn't exist
        if "Customer Reference" not in df.columns:
            df["Customer Reference"] = ""

        df["Credit"] = pd.to_numeric(
            df["Credit"],
            errors="coerce",
        ).fillna(0)

        df["Debit"] = pd.to_numeric(
            df["Debit"],
            errors="coerce",
        ).fillna(0)

        df["Balance"] = pd.to_numeric(
            df["Balance"],
            errors="coerce",
        )

        transactions = []

        for _, row in df.iterrows():

            credit = Decimal(str(row["Credit"]))
            debit = Decimal(str(row["Debit"]))

            if debit > 0:
                amount = debit
                transaction_type = TransactionType.DEBIT

            elif credit > 0:
                amount = credit
                transaction_type = TransactionType.CREDIT

            else:
                continue

            transaction_date = pd.to_datetime(
                row["Date"],
                errors="raise",
            ).date()

            customer_reference = None

            if pd.notna(row["Customer Reference"]):
                customer_reference = str(
                    row["Customer Reference"]
                ).strip()

                if customer_reference == "":
                    customer_reference = None

            transactions.append(
                {
                    "transaction_date": transaction_date,
                    "description": str(
                        row["Description"]
                    ).strip(),
                    "amount": amount,
                    "transaction_type": transaction_type,
                    "balance": (
                        Decimal(str(row["Balance"]))
                        if pd.notna(row["Balance"])
                        else None
                    ),
                    "customer_reference": customer_reference,
                }
            )

        return transactions

    def _validate_columns(
        self,
        df: pd.DataFrame,
    ) -> None:

        missing = self.REQUIRED_COLUMNS - set(df.columns)

        if missing:
            raise ValueError(
                f"Missing required columns: {', '.join(missing)}"
            )