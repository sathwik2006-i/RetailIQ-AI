from __future__ import annotations

import shutil
import tempfile
from uuid import UUID

from fastapi import (
    APIRouter,
    Depends,
    File,
    UploadFile,
    status,
)
from sqlalchemy.orm import Session

from app.auth.dependencies import get_current_user
from app.auth.models import User
from app.db.session import get_db
from app.retail_sales.schemas import (
    SaleResponse,
    SalesUploadResponse,
)
from app.retail_sales.service import RetailSalesService

router = APIRouter(
    prefix="/retail-sales",
    tags=["Retail Sales"],
)


@router.post(
    "/upload/{store_id}",
    response_model=SalesUploadResponse,
    status_code=status.HTTP_200_OK,
)
def upload_sales(
    store_id: UUID,
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):

    service = RetailSalesService(db)

    with tempfile.NamedTemporaryFile(
        delete=False,
        suffix=file.filename,
    ) as temp_file:

        shutil.copyfileobj(
            file.file,
            temp_file,
        )

    return service.upload_sales(
        store_id=store_id,
        file_path=temp_file.name,
    )


@router.get(
    "/{store_id}",
    response_model=list[SaleResponse],
    status_code=status.HTTP_200_OK,
)
def get_sales(
    store_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):

    service = RetailSalesService(db)

    return service.get_sales(
        store_id=store_id,
    )