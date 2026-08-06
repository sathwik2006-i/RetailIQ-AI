from uuid import UUID

from sqlalchemy.orm import Session

from app.product.models import Product


class ProductRepository:
    def __init__(self, db: Session):
        self.db = db

    def create(
        self,
        product: Product,
    ) -> Product:
        self.db.add(product)
        self.db.commit()
        self.db.refresh(product)
        return product

    def get_by_id(
        self,
        product_id: UUID,
    ) -> Product | None:
        return (
            self.db.query(Product)
            .filter(Product.id == product_id)
            .first()
        )

    def get_by_sku(
        self,
        store_id: UUID,
        sku: str,
    ) -> Product | None:
        return (
            self.db.query(Product)
            .filter(
                Product.store_id == store_id,
                Product.sku == sku,
            )
            .first()
        )

    def get_by_barcode(
        self,
        store_id: UUID,
        barcode: str,
    ) -> Product | None:
        return (
            self.db.query(Product)
            .filter(
                Product.store_id == store_id,
                Product.barcode == barcode,
            )
            .first()
        )

    def get_all_by_store(
        self,
        store_id: UUID,
    ) -> list[Product]:
        return (
            self.db.query(Product)
            .filter(Product.store_id == store_id,
                    Product.is_active == True,
                    )
            
            .all()
        )

    def update(
        self,
        product: Product,
    ) -> Product:
        self.db.commit()
        self.db.refresh(product)
        return product

    def delete(
        self,
        product: Product,
    ) -> None:
        self.db.delete(product)
        self.db.commit()

    def get_by_name(
        self,
        store_id: UUID,
        name: str,
    ) -> Product | None:
        return (
            self.db.query(Product)
            .filter(
                Product.store_id == store_id,
                Product.name.ilike(name),
        )
        .first()
    )
    def bulk_create(
        self,
        products: list[Product],
    ) -> list[Product]:

        self.db.add_all(products)

        self.db.commit()

        for product in products:
            self.db.refresh(product)

        return products