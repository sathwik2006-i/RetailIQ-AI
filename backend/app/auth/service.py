from sqlalchemy.orm import Session

from app.auth.models import User
from app.auth.repository import UserRepository
from app.auth.schemas import Token, UserCreate
from app.core.exceptions import (
    EmailAlreadyExistsError,
    InvalidCredentialsError,
)
from app.core.security import (
    create_access_token,
    hash_password,
    verify_password,
)
from app.organization.models import Organization
from app.organization.repository import OrganizationRepository


class UserService:
    def __init__(self, db: Session):
        self.repository = UserRepository(db)
        self.organization_repository = OrganizationRepository(db)

    def register_user(
        self,
        user_data: UserCreate,
    ) -> User:

        existing_user = self.repository.get_by_email(
            user_data.email,
        )

        if existing_user:
            raise EmailAlreadyExistsError()

        organization = self.organization_repository.get_by_name(
            user_data.organization_name,
        )

        if organization is None:
            organization = Organization(
                name=user_data.organization_name,
            )

            organization = self.organization_repository.create(
                organization,
            )

        user = User(
            email=user_data.email,
            full_name=user_data.full_name,
            hashed_password=hash_password(
                user_data.password,
            ),
            organization_id=organization.id,
        )

        return self.repository.create(user)

    def authenticate_user(
        self,
        email: str,
        password: str,
    ) -> User:

        user = self.repository.get_by_email(
            email,
        )

        if user is None:
            raise InvalidCredentialsError()

        if not verify_password(
            password,
            user.hashed_password,
        ):
            raise InvalidCredentialsError()

        return user

    def login_user(
        self,
        email: str,
        password: str,
    ) -> Token:

        user = self.authenticate_user(
            email,
            password,
        )

        access_token = create_access_token(
            data={
                "sub": str(user.id),
                "email": user.email,
            }
        )

        return Token(
            access_token=access_token,
            token_type="bearer",
        )