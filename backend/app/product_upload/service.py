from __future__ import annotations

from uuid import UUID

from sqlalchemy.orm import Session

from app.product.models import Product
from app.product.repository import ProductRepository
from app.product_upload.parser import ProductUploadParser


class ProductUploadService:

    def __init__(
        self,
        db: Session,
    ):
        self.db = db

        self.parser = ProductUploadParser()

        self.repository = ProductRepository(db)

    def upload_products(
        self,
        store_id: UUID,
        file_path: str,
    ):

        products = self.parser.parse(file_path)

        created = 0

        duplicates = 0

        failed = 0

        product_objects = []

        for item in products:

            existing = self.repository.get_by_sku(
                store_id=store_id,
                sku=item["sku"],
            )

            if existing:
                duplicates += 1
                continue

            try:

                product_objects.append(
                    Product(
                        store_id=store_id,
                        name=item["name"],
                        sku=item["sku"],
                        barcode=item["barcode"],
                        category=item["category"],
                        brand=item["brand"],
                        description=item["description"],
                        cost_price=item["cost_price"],
                        selling_price=item["selling_price"],
                    )
                )

                created += 1

            except Exception:

                failed += 1

        if product_objects:

            self.repository.bulk_create(
                product_objects
            )

        return {
            "products_created": created,
            "duplicates": duplicates,
            "failed_rows": failed,
        }