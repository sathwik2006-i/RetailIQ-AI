from pydantic import BaseModel


class ProductUploadResponse(BaseModel):
    products_created: int
    duplicates: int
    failed_rows: int