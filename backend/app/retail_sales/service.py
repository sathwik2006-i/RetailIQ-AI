from __future__ import annotations

from uuid import UUID

from sqlalchemy.orm import Session

from app.product.repository import ProductRepository
from app.retail_sales.models import Sale
from app.retail_sales.parser import RetailSalesParser
from app.retail_sales.repository import RetailSalesRepository
from app.retail_sales.schemas import SaleResponse


class RetailSalesService:

    def __init__(
        self,
        db: Session,
    ):
        self.db = db

        self.parser = RetailSalesParser()

        self.product_repository = ProductRepository(db)

        self.sales_repository = RetailSalesRepository(db)

    def upload_sales(
        self,
        store_id: UUID,
        file_path: str,
    ):

        sales = self.parser.parse(file_path)

        processed = 0

        missing_products = []

        sale_objects = []

        for sale in sales:

            product = self.product_repository.get_by_name(
                store_id=store_id,
                name=sale["product_name"],
            )

            if not product:
                missing_products.append(
                    sale["product_name"]
                )
                continue

            sale_objects.append(
                Sale(
                    store_id=store_id,
                    product_id=product.id,
                    quantity=sale["quantity"],
                    cost_price=product.cost_price,
                    selling_price=product.selling_price,
                    sale_date=sale["sale_date"],
                )
            )

            processed += 1

        if sale_objects:
            self.sales_repository.bulk_create(
                sale_objects
            )

        return {
            "sales_processed": processed,
            "inventory_updated": processed,
            "missing_products": list(
                set(missing_products)
            ),
            "out_of_stock": [],
            "failed_rows": len(
                missing_products
            ),
        }

    def get_sales(
        self,
        store_id: UUID,
    ) -> list[SaleResponse]:

        sales = self.sales_repository.get_all_by_store(
            store_id
        )

        return [

            SaleResponse(

            id=sale.id,

            store_id=sale.store_id,

            product_id=sale.product_id,

            product_name=sale.product.name,

            quantity=sale.quantity,

            cost_price=sale.cost_price,

            selling_price=sale.selling_price,

            sale_date=sale.sale_date,

            created_at=sale.created_at,

            updated_at=sale.updated_at,

        )

        for sale in sales

]