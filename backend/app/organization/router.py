from uuid import UUID

from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.organization.schemas import (
    OrganizationCreate,
    OrganizationResponse,
)
from app.organization.service import OrganizationService

router = APIRouter(
    prefix="/organizations",
    tags=["Organizations"],
)


@router.post(
    "/",
    response_model=OrganizationResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_organization(
    organization_data: OrganizationCreate,
    db: Session = Depends(get_db),
):
    service = OrganizationService(db)

    organization = service.create_organization(
        organization_data,
    )

    return OrganizationResponse.model_validate(
        organization,
    )


@router.get(
    "/{organization_id}",
    response_model=OrganizationResponse,
)
def get_organization(
    organization_id: UUID,
    db: Session = Depends(get_db),
):
    service = OrganizationService(db)

    organization = service.get_organization(
        organization_id,
    )

    return OrganizationResponse.model_validate(
        organization,
    )