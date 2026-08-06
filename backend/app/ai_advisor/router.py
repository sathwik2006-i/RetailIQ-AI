from __future__ import annotations

from uuid import UUID

from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.ai_advisor.schemas import AIAdvisorResponse
from app.ai_advisor.service import AIAdvisorService
from app.auth.dependencies import get_current_user
from app.auth.models import User
from app.db.session import get_db

router = APIRouter(
    prefix="/ai-advisor",
    tags=["AI Advisor"],
)


@router.get(
    "/{store_id}",
    response_model=AIAdvisorResponse,
    status_code=status.HTTP_200_OK,
)
def get_ai_advice(
    store_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    service = AIAdvisorService(db)

    return service.get_ai_advice(
        current_user=current_user,
        store_id=store_id,
    )