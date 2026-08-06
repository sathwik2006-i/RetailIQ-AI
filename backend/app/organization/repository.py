from uuid import UUID

from sqlalchemy import select

from app.core.base_repository import BaseRepository
from app.organization.models import Organization


class OrganizationRepository(BaseRepository):

    def get_by_id(
        self,
        organization_id: UUID,
    ) -> Organization | None:
        return self.db.get(
            Organization,
            organization_id,
        )

    def get_by_name(
        self,
        name: str,
    ) -> Organization | None:
        stmt = select(Organization).where(
            Organization.name == name
        )
        return self.db.scalar(stmt)

    def create(
        self,
        organization: Organization,
    ) -> Organization:
        self.db.add(organization)
        self.db.commit()
        self.db.refresh(organization)
        return organization

    def update(
        self,
        organization: Organization,
    ) -> Organization:
        self.db.commit()
        self.db.refresh(organization)
        return organization

    def delete(
        self,
        organization: Organization,
    ) -> None:
        self.db.delete(organization)
        self.db.commit()