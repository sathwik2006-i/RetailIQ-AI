from __future__ import annotations

from decimal import Decimal
from pathlib import Path

import pandas as pd


class ProductUploadParser:

    REQUIRED_COLUMNS = {
        "Name",
        "SKU",
        "Barcode",
        "Category",
        "Brand",
        "Cost Price",
        "Selling Price",
        "Description",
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

        products = []

        for _, row in df.iterrows():

            products.append(
                {
                    "name": str(
                        row["Name"]
                    ).strip(),

                    "sku": str(
                        row["SKU"]
                    ).strip(),

                    "barcode": (
                        str(
                            row["Barcode"]
                        ).strip()
                        if pd.notna(row["Barcode"])
                        else None
                    ),

                    "category": str(
                        row["Category"]
                    ).strip(),

                    "brand": str(
                        row["Brand"]
                    ).strip(),

                    "cost_price": Decimal(
                        str(
                            row["Cost Price"]
                        )
                    ),

                    "selling_price": Decimal(
                        str(
                            row["Selling Price"]
                        )
                    ),

                    "description": (
                        str(
                            row["Description"]
                        ).strip()
                        if pd.notna(
                            row["Description"]
                        )
                        else None
                    ),
                }
            )

        return products

    def _validate_columns(
        self,
        df: pd.DataFrame,
    ):

        missing = (
            self.REQUIRED_COLUMNS
            - set(df.columns)
        )

        if missing:

            raise ValueError(
                f"Missing required columns: {', '.join(missing)}"
            )