from sqlalchemy import Column, Integer, String, Enum
from app.db.database import Base
import enum

class AddressMode(str, enum.Enum):
    HOME = "Home"
    OFFICE = "Office"
    OTHERS = "Others"

class User(Base):
    __tablename__ = "users"

    user_id = Column(Integer, primary_key=True, index=True)
    first_name = Column(String, index=True)
    last_name = Column(String, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    phone = Column(String(10), nullable=True)
    
    # Address details
    address_line = Column(String)
    address_mode = Column(Enum(AddressMode, values_callable=lambda obj: [e.value for e in obj]), default=AddressMode.HOME)
