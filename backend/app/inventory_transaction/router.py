from uuid import UUID
from fastapi import APIRouter, Depends, Response, status
from sqlalchemy.orm import Session

from app.auth.dependencies import get_current_user
from app.auth.models import User
from app.db.session import get_db
from app.inventory_transaction.schemas import (
    InventoryTransactionCreate,
    InventoryTransactionResponse,
)
from app.inventory_transaction.service import (
    InventoryTransactionService,
)

router = APIRouter(
    prefix="/inventory-transactions",
    tags=["Inventory Transactions"],
)


@router.post(
    "",
    response_model=InventoryTransactionResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_transaction(
    transaction_data: InventoryTransactionCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    service = InventoryTransactionService(db)

    return service.create_transaction(
        current_user,
        transaction_data,
    )

@router.get(
    "",
    response_model=list[InventoryTransactionResponse],
)
def get_all_transactions(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    service = InventoryTransactionService(db)

    return service.get_all_transactions(
        current_user,
    )



@router.get(
    "/{transaction_id}",
    response_model=InventoryTransactionResponse,
)
def get_transaction(
    transaction_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    service = InventoryTransactionService(db)

    return service.get_transaction(
        current_user,
        transaction_id,
    )


@router.get(
    "/inventory/{inventory_id}",
    response_model=list[InventoryTransactionResponse],
)
def get_inventory_transactions(
    inventory_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    service = InventoryTransactionService(db)

    return service.get_inventory_transactions(
        current_user,
        inventory_id,
    )

@router.delete(
    "/{transaction_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
def delete_transaction(
    transaction_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    service = InventoryTransactionService(db)

    service.delete_transaction(
        current_user,
        transaction_id,
    )

    return Response(
        status_code=status.HTTP_204_NO_CONTENT,
    )