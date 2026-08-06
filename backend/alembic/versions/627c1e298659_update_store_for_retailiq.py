"""update_store_for_retailiq

Revision ID: 627c1e298659
Revises: f69075e1b5b5
Create Date: 2026-07-30 22:57:03.840244

"""

from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql


# revision identifiers, used by Alembic.
revision: str = "627c1e298659"
down_revision: Union[str, Sequence[str], None] = "f69075e1b5b5"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""

    business_category_enum = postgresql.ENUM(
        "SUPERMARKET",
        "GROCERY",
        "PHARMACY",
        "ELECTRONICS",
        "BAKERY",
        "CLOTHING",
        "RESTAURANT",
        "OTHER",
        name="business_category",
    )

    business_category_enum.create(op.get_bind(), checkfirst=True)

    # Add locality
    op.add_column(
        "stores",
        sa.Column("locality", sa.String(length=100), nullable=True),
    )

    op.execute(
        "UPDATE stores SET locality = 'Unknown' WHERE locality IS NULL"
    )

    op.alter_column(
        "stores",
        "locality",
        existing_type=sa.VARCHAR(length=100),
        nullable=False,
    )

    # Add business category
    op.add_column(
        "stores",
        sa.Column(
            "business_category",
            business_category_enum,
            nullable=True,
        ),
    )

    op.execute(
        "UPDATE stores SET business_category = 'OTHER' WHERE business_category IS NULL"
    )

    op.alter_column(
        "stores",
        "business_category",
        existing_type=business_category_enum,
        nullable=False,
    )

    # Make city mandatory
    op.alter_column(
        "stores",
        "city",
        existing_type=sa.VARCHAR(length=100),
        nullable=False,
    )

    # Remove old columns
    op.drop_column("stores", "email")
    op.drop_column("stores", "postal_code")
    op.drop_column("stores", "state")
    op.drop_column("stores", "phone")
    op.drop_column("stores", "country")
    op.drop_column("stores", "address")


def downgrade() -> None:
    """Downgrade schema."""

    op.add_column(
        "stores",
        sa.Column("address", sa.VARCHAR(length=255), nullable=True),
    )

    op.add_column(
        "stores",
        sa.Column("country", sa.VARCHAR(length=100), nullable=True),
    )

    op.add_column(
        "stores",
        sa.Column("phone", sa.VARCHAR(length=20), nullable=True),
    )

    op.add_column(
        "stores",
        sa.Column("state", sa.VARCHAR(length=100), nullable=True),
    )

    op.add_column(
        "stores",
        sa.Column("postal_code", sa.VARCHAR(length=20), nullable=True),
    )

    op.add_column(
        "stores",
        sa.Column("email", sa.VARCHAR(length=255), nullable=True),
    )

    op.alter_column(
        "stores",
        "city",
        existing_type=sa.VARCHAR(length=100),
        nullable=True,
    )

    op.drop_column("stores", "business_category")
    op.drop_column("stores", "locality")

    business_category_enum = postgresql.ENUM(
        "SUPERMARKET",
        "GROCERY",
        "PHARMACY",
        "ELECTRONICS",
        "BAKERY",
        "CLOTHING",
        "RESTAURANT",
        "OTHER",
        name="business_category",
    )

    business_category_enum.drop(op.get_bind(), checkfirst=True)