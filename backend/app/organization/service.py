from uuid import UUID

from sqlalchemy.orm import Session

from app.core.exceptions import (
    OrganizationAlreadyExistsError,
    OrganizationNotFoundError,
)
from app.organization.models import Organization
from app.organization.repository import OrganizationRepository
from app.organization.schemas import (
    OrganizationCreate,
    OrganizationUpdate,
)


class OrganizationService:
    def __init__(self, db: Session):
        self.repository = OrganizationRepository(db)

    def create_organization(
        self,
        organization_data: OrganizationCreate,
    ) -> Organization:

        existing = self.repository.get_by_name(
            organization_data.name,
        )

        if existing:
            raise OrganizationAlreadyExistsError()

        organization = Organization(
            name=organization_data.name,
            description=organization_data.description,
        )

        return self.repository.create(
            organization,
        )

    def get_organization(
        self,
        organization_id: UUID,
    ) -> Organization:

        organization = self.repository.get_by_id(
            organization_id,
        )

        if organization is None:
            raise OrganizationNotFoundError()

        return organization

    def update_organization(
        self,
        organization: Organization,
        data: OrganizationUpdate,
    ) -> Organization:

        if data.name is not None:
            organization.name = data.name

        if data.description is not None:
            organization.description = data.description

        if data.is_active is not None:
            organization.is_active = data.is_active

        return self.repository.update(
            organization,
        )

    def delete_organization(
        self,
        organization: Organization,
    ) -> None:
        self.repository.delete(
            organization,
        )