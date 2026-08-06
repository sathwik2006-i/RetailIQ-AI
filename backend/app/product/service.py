from uuid import UUID

from sqlalchemy.orm import Session

from app.auth.models import User
from app.core.exceptions import (
    ProductAlreadyExistsError,
    ProductNotFoundError,
    StoreNotFoundError,
)
from app.product.models import Product
from app.product.repository import ProductRepository
from app.product.schemas import ProductCreate, ProductUpdate
from app.store.repository import StoreRepository


class ProductService:
    def __init__(self, db: Session):
        self.product_repository = ProductRepository(db)
        self.store_repository = StoreRepository(db)

    def create_product(
        self,
        current_user: User,
        product_data: ProductCreate,
    ) -> Product:

        store = self.store_repository.get_by_id(
            product_data.store_id,
        )

        if (
            store is None
            or store.organization_id != current_user.organization_id
        ):
            raise StoreNotFoundError()

        existing_sku = self.product_repository.get_by_sku(
            product_data.store_id,
            product_data.sku,
        )

        if existing_sku:
            raise ProductAlreadyExistsError()

        if product_data.barcode:
            existing_barcode = self.product_repository.get_by_barcode(
                product_data.store_id,
                product_data.barcode,
            )

            if existing_barcode:
                raise ProductAlreadyExistsError()

        product = Product(
            store_id=product_data.store_id,
            name=product_data.name,
            sku=product_data.sku,
            barcode=product_data.barcode,
            category=product_data.category,
            brand=product_data.brand,
            description=product_data.description,
            cost_price=product_data.cost_price,
            selling_price=product_data.selling_price,
        )

        return self.product_repository.create(product)

    def get_product(
        self,
        current_user: User,
        product_id: UUID,
    ) -> Product:

        product = self.product_repository.get_by_id(
            product_id,
        )

        if product is None:
            raise ProductNotFoundError()

        store = self.store_repository.get_by_id(
            product.store_id,
        )

        if (
            store is None
            or store.organization_id != current_user.organization_id
        ):
            raise ProductNotFoundError()

        return product

    def get_all_products(
        self,
        current_user: User,
        store_id: UUID,
    ) -> list[Product]:

        store = self.store_repository.get_by_id(
            store_id,
        )

        if (
            store is None
            or store.organization_id != current_user.organization_id
        ):
            raise StoreNotFoundError()

        return self.product_repository.get_all_by_store(
            store_id,
        )

    def update_product(
        self,
        current_user: User,
        product_id: UUID,
        product_data: ProductUpdate,
    ) -> Product:

        product = self.get_product(
            current_user,
            product_id,
        )

        update_data = product_data.model_dump(
            exclude_unset=True,
        )

        if (
            "sku" in update_data
            and update_data["sku"] != product.sku
        ):
            existing = self.product_repository.get_by_sku(
                product.store_id,
                update_data["sku"],
            )

            if existing:
                raise ProductAlreadyExistsError()

        if (
            "barcode" in update_data
            and update_data["barcode"]
            and update_data["barcode"] != product.barcode
        ):
            existing = self.product_repository.get_by_barcode(
                product.store_id,
                update_data["barcode"],
            )

            if existing:
                raise ProductAlreadyExistsError()

        for field, value in update_data.items():
            setattr(product, field, value)

        return self.product_repository.update(product)
    def delete_product(
        self,
        current_user: User,
        product_id: UUID,
    ) -> None:

        product = self.get_product(
            current_user,
            product_id,
        )

        product.is_active = False

        self.product_repository.update(product)