from uuid import UUID

from fastapi import APIRouter, Depends, Response, status
from sqlalchemy.orm import Session

from app.auth.dependencies import get_current_user
from app.auth.models import User
from app.db.session import get_db
from app.product.schemas import (
    ProductCreate,
    ProductResponse,
    ProductUpdate,
)
from app.product.service import ProductService

router = APIRouter(
    prefix="/products",
    tags=["Products"],
)


@router.post(
    "/",
    response_model=ProductResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_product(
    product_data: ProductCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    service = ProductService(db)

    product = service.create_product(
        current_user=current_user,
        product_data=product_data,
    )

    return ProductResponse.model_validate(product)


@router.get(
    "/store/{store_id}",
    response_model=list[ProductResponse],
)
def get_all_products(
    store_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    service = ProductService(db)

    products = service.get_all_products(
        current_user=current_user,
        store_id=store_id,
    )

    return [
        ProductResponse.model_validate(product)
        for product in products
    ]


@router.get(
    "/{product_id}",
    response_model=ProductResponse,
)
def get_product(
    product_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    service = ProductService(db)

    product = service.get_product(
        current_user=current_user,
        product_id=product_id,
    )

    return ProductResponse.model_validate(product)


@router.patch(
    "/{product_id}",
    response_model=ProductResponse,
)
def update_product(
    product_id: UUID,
    product_data: ProductUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    service = ProductService(db)

    product = service.update_product(
        current_user=current_user,
        product_id=product_id,
        product_data=product_data,
    )

    return ProductResponse.model_validate(product)


@router.delete(
    "/{product_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
def delete_product(
    product_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    service = ProductService(db)

    service.delete_product(
        current_user=current_user,
        product_id=product_id,
    )

    return Response(status_code=status.HTTP_204_NO_CONTENT)