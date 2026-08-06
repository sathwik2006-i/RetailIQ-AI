from __future__ import annotations

import shutil
import tempfile
from pathlib import Path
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
from app.product_upload.schemas import (
    ProductUploadResponse,
)
from app.product_upload.service import (
    ProductUploadService,
)

router = APIRouter(
    prefix="/products",
    tags=["Products"],
)


@router.post(
    "/upload/{store_id}",
    response_model=ProductUploadResponse,
    status_code=status.HTTP_200_OK,
)
def upload_products(
    store_id: UUID,
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):

    service = ProductUploadService(db)

    with tempfile.NamedTemporaryFile(
        delete=False,
        suffix=Path(file.filename).suffix,
    ) as temp_file:

        shutil.copyfileobj(
            file.file,
            temp_file,
        )

    try:

        return service.upload_products(
            store_id=store_id,
            file_path=temp_file.name,
        )

    finally:

        Path(temp_file.name).unlink(
            missing_ok=True,
        )