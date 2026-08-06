from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field

from app.store.models import BusinessCategory


class StoreCreate(BaseModel):
    name: str = Field(
        min_length=2,
        max_length=150,
    )

    city: str = Field(
        min_length=2,
        max_length=100,
    )

    locality: str = Field(
        min_length=2,
        max_length=100,
    )

    business_category: BusinessCategory


class StoreUpdate(BaseModel):
    name: str | None = Field(
        default=None,
        min_length=2,
        max_length=150,
    )

    city: str | None = Field(
        default=None,
        min_length=2,
        max_length=100,
    )

    locality: str | None = Field(
        default=None,
        min_length=2,
        max_length=100,
    )

    business_category: BusinessCategory | None = None

    is_active: bool | None = None


class StoreResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    organization_id: UUID
    name: str
    city: str
    locality: str
    business_category: BusinessCategory
    is_active: bool