from uuid import UUID
import shutil
import tempfile
from pathlib import Path

from fastapi import (
    APIRouter,
    Depends,
    File,
    Form,
    HTTPException,
    UploadFile,
    status,
)
from sqlalchemy.orm import Session

from app.auth.dependencies import get_current_user
from app.auth.models import User
from app.db.session import get_db
from app.sales.schemas import (
    StatementUploadResponse,
)
from app.sales.service import SalesService

router = APIRouter(
    prefix="/sales",
    tags=["Sales"],
)


@router.post(
    "/upload",
    response_model=StatementUploadResponse,
    status_code=status.HTTP_201_CREATED,
)
def upload_statement(
    store_id: UUID = Form(...),
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    service = SalesService(db)

    suffix = Path(file.filename).suffix

    with tempfile.NamedTemporaryFile(
        delete=False,
        suffix=suffix,
    ) as temp_file:

        shutil.copyfileobj(file.file, temp_file)

        temp_path = temp_file.name

    try:

        upload = service.upload_statement(
            store_id=store_id,
            file_path=temp_path,
        )

        return StatementUploadResponse.model_validate(upload)

    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e),
        )

    finally:
        Path(temp_path).unlink(missing_ok=True)