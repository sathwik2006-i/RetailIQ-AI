from uuid import UUID

from sqlalchemy.orm import Session

from app.auth.models import User
from app.store.models import Store
from app.store.repository import StoreRepository
from app.store.schemas import StoreCreate, StoreUpdate
from app.core.exceptions import (
    StoreAlreadyExistsError,
    StoreNotFoundError,
)
from app.store.models import BusinessCategory


class StoreService:
    def __init__(self, db: Session):
        self.repository = StoreRepository(db)

    def create_store(
        self,
        current_user: User,
        store_data: StoreCreate,
    ) -> Store:

        existing_store = self.repository.get_by_name(
            current_user.organization_id,
            store_data.name,
        )

        if existing_store:
            raise StoreAlreadyExistsError()

        store = Store(
            organization_id=current_user.organization_id,
            name=store_data.name,
            city=store_data.city,
            locality=store_data.locality,
            business_category=store_data.business_category,
        )

        return self.repository.create(store)

    def get_store(
        self,
        current_user: User,
        store_id: UUID,
    ) -> Store:

        store = self.repository.get_by_id(store_id)

        if (
            store is None
            or store.organization_id != current_user.organization_id
        ):
            raise StoreNotFoundError()

        return store

    def get_all_stores(
        self,
        current_user: User,
    ) -> list[Store]:

        return self.repository.get_all_by_organization(
            current_user.organization_id,
        )

    def update_store(
        self,
        current_user: User,
        store_id: UUID,
        store_data: StoreUpdate,
    ) -> Store:

        store = self.get_store(
            current_user,
            store_id,
        )

        update_data = store_data.model_dump(
            exclude_unset=True,
        )

        if (
            "name" in update_data
            and update_data["name"] != store.name
        ):
            existing_store = self.repository.get_by_name(
                current_user.organization_id,
                update_data["name"],
            )

            if existing_store:
                raise StoreAlreadyExistsError()

        for field, value in update_data.items():
            setattr(store, field, value)

        return self.repository.update(store)

    def delete_store(
        self,
        current_user: User,
        store_id: UUID,
    ) -> None:

        store = self.get_store(
            current_user,
            store_id,
        )

        self.repository.delete(store)