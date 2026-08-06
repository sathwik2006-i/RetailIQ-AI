from uuid import UUID

from fastapi import APIRouter, Depends, Response, status
from sqlalchemy.orm import Session

from app.auth.dependencies import get_current_user
from app.auth.models import User
from app.db.session import get_db
from app.store.schemas import (
    StoreCreate,
    StoreResponse,
    StoreUpdate,
)
from app.store.service import StoreService

router = APIRouter(
    prefix="/stores",
    tags=["Stores"],
)


@router.post(
    "/",
    response_model=StoreResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_store(
    store_data: StoreCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    service = StoreService(db)

    store = service.create_store(
        current_user=current_user,
        store_data=store_data,
    )

    return StoreResponse.model_validate(store)


@router.get(
    "/",
    response_model=list[StoreResponse],
)
def get_all_stores(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    service = StoreService(db)

    stores = service.get_all_stores(current_user)

    return [
        StoreResponse.model_validate(store)
        for store in stores
    ]


@router.get(
    "/{store_id}",
    response_model=StoreResponse,
)
def get_store(
    store_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    service = StoreService(db)

    store = service.get_store(
        current_user=current_user,
        store_id=store_id,
    )

    return StoreResponse.model_validate(store)


@router.patch(
    "/{store_id}",
    response_model=StoreResponse,
)
def update_store(
    store_id: UUID,
    store_data: StoreUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    service = StoreService(db)

    store = service.update_store(
        current_user=current_user,
        store_id=store_id,
        store_data=store_data,
    )

    return StoreResponse.model_validate(store)


@router.delete(
    "/{store_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
def delete_store(
    store_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    service = StoreService(db)

    service.delete_store(
        current_user=current_user,
        store_id=store_id,
    )

    return Response(status_code=status.HTTP_204_NO_CONTENT)