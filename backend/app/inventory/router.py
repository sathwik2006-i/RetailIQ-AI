from uuid import UUID

from fastapi import APIRouter, Depends, Response, status
from sqlalchemy.orm import Session

from app.auth.dependencies import get_current_user
from app.auth.models import User
from app.db.session import get_db
from app.inventory.schemas import (
    InventoryCreate,
    InventoryResponse,
    InventoryUpdate,
)
from app.inventory.service import InventoryService

router = APIRouter(
    prefix="/inventory",
    tags=["Inventory"],
)


@router.post(
    "/",
    response_model=InventoryResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_inventory(
    inventory_data: InventoryCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    service = InventoryService(db)

    inventory = service.create_inventory(
        current_user=current_user,
        inventory_data=inventory_data,
    )

    return InventoryResponse.model_validate(inventory)


@router.get(
    "/{inventory_id}",
    response_model=InventoryResponse,
)
def get_inventory(
    inventory_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    service = InventoryService(db)

    inventory = service.get_inventory(
        current_user=current_user,
        inventory_id=inventory_id,
    )

    return InventoryResponse.model_validate(inventory)


@router.get(
    "/product/{product_id}",
    response_model=InventoryResponse,
)
def get_inventory_by_product(
    product_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    service = InventoryService(db)

    inventory = service.get_inventory_by_product(
        current_user=current_user,
        product_id=product_id,
    )

    return InventoryResponse.model_validate(inventory)


@router.patch(
    "/{inventory_id}",
    response_model=InventoryResponse,
)
def update_inventory(
    inventory_id: UUID,
    inventory_data: InventoryUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    service = InventoryService(db)

    inventory = service.update_inventory(
        current_user=current_user,
        inventory_id=inventory_id,
        inventory_data=inventory_data,
    )

    return InventoryResponse.model_validate(inventory)


@router.delete(
    "/{inventory_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
def delete_inventory(
    inventory_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    service = InventoryService(db)

    service.delete_inventory(
        current_user=current_user,
        inventory_id=inventory_id,
    )

    return Response(status_code=status.HTTP_204_NO_CONTENT)