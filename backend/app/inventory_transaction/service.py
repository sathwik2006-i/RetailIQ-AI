from uuid import UUID

from sqlalchemy.orm import Session

from app.auth.models import User
from app.core.exceptions import (
    InventoryNotFoundError,
    InsufficientInventoryError,
)
from app.inventory.service import InventoryService
from app.inventory_transaction.models import (
    InventoryTransaction,
    TransactionType,
)
from app.inventory_transaction.repository import (
    InventoryTransactionRepository,
)
from app.inventory_transaction.schemas import (
    InventoryTransactionCreate,
)


class InventoryTransactionService:
    def __init__(self, db: Session):
        self.repository = InventoryTransactionRepository(db)
        self.inventory_service = InventoryService(db)
        self.db = db

    def create_transaction(
        self,
        current_user: User,
        transaction_data: InventoryTransactionCreate,
    ) -> InventoryTransaction:

        inventory = self.inventory_service.get_inventory(
            current_user,
            transaction_data.inventory_id,
        )

        if inventory is None:
            raise InventoryNotFoundError()

        if transaction_data.transaction_type in (
            TransactionType.INITIAL_STOCK,
            TransactionType.PURCHASE,
            TransactionType.RETURN,
            TransactionType.ADJUSTMENT,
        ):
            inventory.quantity += transaction_data.quantity

        elif transaction_data.transaction_type in (
            TransactionType.SALE,
            TransactionType.DAMAGE,
        ):
            if inventory.quantity < transaction_data.quantity:
                raise InsufficientInventoryError()

            inventory.quantity -= transaction_data.quantity

        transaction = InventoryTransaction(
            inventory_id=transaction_data.inventory_id,
            transaction_type=transaction_data.transaction_type,
            quantity=transaction_data.quantity,
            notes=transaction_data.notes,
        )

        self.db.add(transaction)

        self.db.commit()

        self.db.refresh(transaction)

        return transaction

    def get_transaction(
        self,
        current_user: User,
        transaction_id: UUID,
    ) -> InventoryTransaction:

        transaction = self.repository.get_by_id(
            transaction_id,
        )

        if transaction is None:
            raise InventoryNotFoundError()

        self.inventory_service.get_inventory(
            current_user,
            transaction.inventory_id,
        )

        return transaction

    def get_inventory_transactions(
        self,
        current_user: User,
        inventory_id: UUID,
    ) -> list[InventoryTransaction]:

        self.inventory_service.get_inventory(
            current_user,
            inventory_id,
        )

        return self.repository.get_by_inventory(
            inventory_id,
        )

    def delete_transaction(
        self,
        current_user: User,
        transaction_id: UUID,
    ) -> None:

        transaction = self.get_transaction(
            current_user,
            transaction_id,
        )

        self.repository.delete(
            transaction,
        )

        self.db.commit()
    

    def get_all_transactions(
        self,
        current_user: User,
    ) -> list[InventoryTransaction]:

        return self.repository.get_all()