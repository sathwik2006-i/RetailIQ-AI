from sqlalchemy.orm import Session

from app.organization.repository import OrganizationRepository


class OrganizationService:
    def __init__(self, db: Session):
        self.repository = OrganizationRepository(db)