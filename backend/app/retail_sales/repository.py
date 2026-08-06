from uuid import UUID

from sqlalchemy.orm import Session

from app.retail_sales.models import Sale


class RetailSalesRepository:

    def __init__(
        self,
        db: Session,
    ):
        self.db = db

    def create(
        self,
        sale: Sale,
    ) -> Sale:
        self.db.add(sale)
        self.db.commit()
        self.db.refresh(sale)
        return sale

    def bulk_create(
        self,
        sales: list[Sale],
    ) -> list[Sale]:
        self.db.add_all(sales)
        self.db.commit()

        for sale in sales:
            self.db.refresh(sale)

        return sales

    def get_all_by_store(
        self,
        store_id: UUID,
    ) -> list[Sale]:
        return (
            self.db.query(Sale)
            .filter(
                Sale.store_id == store_id,
            )
            .order_by(
                Sale.sale_date.desc(),
            )
            .all()
        )