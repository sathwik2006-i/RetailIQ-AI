from uuid import UUID

from sqlalchemy.orm import Session

from app.store.models import Store


class StoreRepository:
    def __init__(self, db: Session):
        self.db = db

    def create(
        self,
        store: Store,
    ) -> Store:
        self.db.add(store)
        self.db.commit()
        self.db.refresh(store)
        return store

    def get_by_id(
        self,
        store_id: UUID,
    ) -> Store | None:
        return (
            self.db.query(Store)
            .filter(Store.id == store_id)
            .first()
        )

    def get_by_name(
        self,
        organization_id: UUID,
        name: str,
    ) -> Store | None:
        return (
            self.db.query(Store)
            .filter(
                Store.organization_id == organization_id,
                Store.name == name,
            )
            .first()
        )

    def get_all_by_organization(
        self,
        organization_id: UUID,
    ) -> list[Store]:
        return (
            self.db.query(Store)
            .filter(Store.organization_id == organization_id)
            .all()
        )

    def update(
        self,
        store: Store,
    ) -> Store:
        self.db.commit()
        self.db.refresh(store)
        return store

    def delete(
        self,
        store: Store,
    ) -> None:
        self.db.delete(store)
        self.db.commit()