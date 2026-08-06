from __future__ import annotations

from uuid import UUID

from sqlalchemy.orm import Session

from app.ai_advisor.repository import AIAdvisorRepository
from app.ai_advisor.schemas import AIAdvisorResponse
from app.auth.models import User
from app.store.service import StoreService


class AIAdvisorService:

    def __init__(
        self,
        db: Session,
    ):
        self.repository = AIAdvisorRepository(db)
        self.store_service = StoreService(db)

    def get_ai_advice(
        self,
        current_user: User,
        store_id: UUID,
    ) -> AIAdvisorResponse:

        self.store_service.get_store(
            current_user=current_user,
            store_id=store_id,
        )

        advice = self.repository.get_ai_advice(
            store_id
        )

        return AIAdvisorResponse.model_validate(
            advice
        )