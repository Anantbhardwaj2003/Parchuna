from sqlalchemy import Column, ForeignKey, Integer, JSON, UniqueConstraint

from app.db.database import Base


class Cart(Base):
    __tablename__ = "carts"
    __table_args__ = (UniqueConstraint("user_id", name="uq_carts_user_id"),)

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.user_id"), nullable=False, index=True)
    items = Column(JSON, nullable=False, default=list)