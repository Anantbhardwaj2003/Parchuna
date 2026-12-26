from sqlalchemy import BigInteger, Column, DateTime, String, func

from app.db.database import Base


class Admin(Base):
    __tablename__ = "admins"

    admin_id = Column(BigInteger, primary_key=True, index=True)
    username = Column(String(100), nullable=False, unique=True, index=True)
    password_hash = Column(String, nullable=False)
    updated_date = Column(
        DateTime(timezone=True), nullable=False, server_default=func.now()
    )