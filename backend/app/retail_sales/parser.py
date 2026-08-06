from __future__ import annotations

from pathlib import Path

import pandas as pd


class RetailSalesParser:

    REQUIRED_COLUMNS = {
        "Date",
        "Product",
        "Quantity",
    }

    def parse(
        self,
        file_path: str | Path,
    ) -> list[dict]:

        file_path = Path(file_path)

        if file_path.suffix.lower() == ".csv":
            df = pd.read_csv(file_path)

        elif file_path.suffix.lower() in {
            ".xlsx",
            ".xls",
        }:
            df = pd.read_excel(file_path)

        else:
            raise ValueError(
                "Unsupported file format."
            )

        self._validate_columns(df)

        sales = []

        for _, row in df.iterrows():

            sales.append(
                {
                    "sale_date": pd.to_datetime(
                        row["Date"]
                    ).date(),
                    "product_name": str(
                        row["Product"]
                    ).strip(),
                    "quantity": int(
                        row["Quantity"]
                    ),
                }
            )

        return sales

    def _validate_columns(
        self,
        df: pd.DataFrame,
    ) -> None:

        missing = (
            self.REQUIRED_COLUMNS
            - set(df.columns)
        )

        if missing:
            raise ValueError(
                f"Missing required columns: {', '.join(missing)}"
            )