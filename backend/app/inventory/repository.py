from uuid import UUID

from sqlalchemy.orm import Session

from app.inventory.models import Inventory


class InventoryRepository:
    def __init__(self, db: Session):
        self.db = db

    def create(
        self,
        inventory: Inventory,
    ) -> Inventory:
        self.db.add(inventory)
        self.db.commit()
        self.db.refresh(inventory)
        return inventory

    def get_by_id(
        self,
        inventory_id: UUID,
    ) -> Inventory | None:
        return (
            self.db.query(Inventory)
            .filter(Inventory.id == inventory_id)
            .first()
        )

    def get_by_product_id(
        self,
        product_id: UUID,
    ) -> Inventory | None:
        return (
            self.db.query(Inventory)
            .filter(Inventory.product_id == product_id)
            .first()
        )

    def update(
        self,
        inventory: Inventory,
    ) -> Inventory:
        self.db.commit()
        self.db.refresh(inventory)
        return inventory

    def delete(
        self,
        inventory: Inventory,
    ) -> None:
        self.db.delete(inventory)
        self.db.commit()

    def get_all_by_store(
    self,
    store_id: UUID,
    ) -> list[Inventory]:
        return (
            self.db.query(Inventory)
            .join(Inventory.product)
            .filter(
                Inventory.product.has(
                    store_id=store_id,
                )
            )
            .all()
        )