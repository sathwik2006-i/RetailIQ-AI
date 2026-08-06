from uuid import UUID

from sqlalchemy.orm import Session

from app.inventory_transaction.models import InventoryTransaction


class InventoryTransactionRepository:
    def __init__(self, db: Session):
        self.db = db

    def create(
        self,
        transaction: InventoryTransaction,
    ) -> InventoryTransaction:

        self.db.add(transaction)
        return transaction

    def get_by_id(
        self,
        transaction_id: UUID,
    ) -> InventoryTransaction | None:

        return (
            self.db.query(InventoryTransaction)
            .filter(
                InventoryTransaction.id == transaction_id,
            )
            .first()
        )

    def get_by_inventory(
        self,
        inventory_id: UUID,
    ) -> list[InventoryTransaction]:

        return (
            self.db.query(InventoryTransaction)
            .filter(
                InventoryTransaction.inventory_id == inventory_id,
            )
            .order_by(
                InventoryTransaction.created_at.desc(),
            )
            .all()
        )

    def delete(
        self,
        transaction: InventoryTransaction,
    ) -> None:

        self.db.delete(transaction)
        

    def get_all(
        self,
    ) -> list[InventoryTransaction]:

        return (
            self.db.query(InventoryTransaction)
            .order_by(
                InventoryTransaction.created_at.desc(),
            )
            .all()
        )