from __future__ import annotations

from uuid import UUID

from sqlalchemy.orm import Session

from app.auth.models import User
from app.store.service import StoreService
from app.benchmark.repository import BenchmarkRepository
from app.benchmark.schemas import BenchmarkResponse


class BenchmarkService:

    def __init__(
        self,
        db: Session,
    ):
        self.repository = BenchmarkRepository(db)
        self.store_service = StoreService(db)

    def get_benchmark(
        self,
        current_user: User,
        store_id: UUID,
    ) -> BenchmarkResponse:

        # Validate store ownership
        self.store_service.get_store(
            current_user=current_user,
            store_id=store_id,
        )

        benchmark = self.repository.get_benchmark(
            store_id
        )

        return BenchmarkResponse.model_validate(
            benchmark
        )