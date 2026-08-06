from uuid import UUID

from sqlalchemy.orm import Session

from app.auth.models import User
from app.core.exceptions import (
    InventoryAlreadyExistsError,
    InventoryNotFoundError,
    InventoryValidationError,
    ProductNotFoundError,
)
from app.inventory.models import Inventory
from app.inventory.repository import InventoryRepository
from app.inventory.schemas import (
    InventoryCreate,
    InventoryUpdate,
)
from app.product.service import ProductService


class InventoryService:
    def __init__(self, db: Session):
        self.inventory_repository = InventoryRepository(db)
        self.product_service = ProductService(db)

    def create_inventory(
        self,
        current_user: User,
        inventory_data: InventoryCreate,
    ) -> Inventory:

        product = self.product_service.get_product(
            current_user,
            inventory_data.product_id,
        )

        if product is None:
            raise ProductNotFoundError()

        existing_inventory = self.inventory_repository.get_by_product_id(
            inventory_data.product_id,
        )

        if existing_inventory:
            raise InventoryAlreadyExistsError()

        if inventory_data.reserved_quantity > inventory_data.quantity:
                raise InventoryValidationError()
            

        inventory = Inventory(
            product_id=inventory_data.product_id,
            quantity=inventory_data.quantity,
            reserved_quantity=inventory_data.reserved_quantity,
            reorder_level=inventory_data.reorder_level,
        )

        return self.inventory_repository.create(
            inventory,
        )

    def get_inventory(
        self,
        current_user: User,
        inventory_id: UUID,
    ) -> Inventory:

        inventory = self.inventory_repository.get_by_id(
            inventory_id,
        )

        if inventory is None:
            raise InventoryNotFoundError()

        self.product_service.get_product(
            current_user,
            inventory.product_id,
        )

        return inventory

    def get_inventory_by_product(
        self,
        current_user: User,
        product_id: UUID,
    ) -> Inventory:

        self.product_service.get_product(
            current_user,
            product_id,
        )

        inventory = self.inventory_repository.get_by_product_id(
            product_id,
        )

        if inventory is None:
            raise InventoryNotFoundError()

        return inventory

    def update_inventory(
        self,
        current_user: User,
        inventory_id: UUID,
        inventory_data: InventoryUpdate,
    ) -> Inventory:

        inventory = self.get_inventory(
            current_user,
            inventory_id,
        )

        update_data = inventory_data.model_dump(
            exclude_unset=True,
        )

        quantity = update_data.get(
            "quantity",
            inventory.quantity,
        )

        reserved_quantity = update_data.get(
            "reserved_quantity",
            inventory.reserved_quantity,
        )

        if reserved_quantity > quantity:
            raise ValueError(
                "Reserved quantity cannot exceed available quantity."
            )

        for field, value in update_data.items():
            setattr(
                inventory,
                field,
                value,
            )

        return self.inventory_repository.update(
            inventory,
        )

    def delete_inventory(
        self,
        current_user: User,
        inventory_id: UUID,
    ) -> None:

        inventory = self.get_inventory(
            current_user,
            inventory_id,
        )

        self.inventory_repository.delete(
            inventory,
        )