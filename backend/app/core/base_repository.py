from sqlalchemy.orm import Session


class BaseRepository:
    """Base repository providing database session access."""

    def __init__(self, db: Session):
        self.db = db