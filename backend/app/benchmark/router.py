from __future__ import annotations

from uuid import UUID

from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.auth.dependencies import get_current_user
from app.auth.models import User
from app.benchmark.schemas import BenchmarkResponse
from app.benchmark.service import BenchmarkService
from app.db.session import get_db

router = APIRouter(
    prefix="/benchmark",
    tags=["Benchmark"],
)


@router.get(
    "/{store_id}",
    response_model=BenchmarkResponse,
    status_code=status.HTTP_200_OK,
)
def get_benchmark(
    store_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    service = BenchmarkService(db)

    return service.get_benchmark(
        current_user=current_user,
        store_id=store_id,
    )