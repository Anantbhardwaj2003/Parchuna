from pydantic import BaseModel, EmailStr, Field
from app.models.user import AddressMode

class UserBase(BaseModel):
    first_name: str
    last_name: str
    email: EmailStr
    phone: str | None = None
    address_line: str
    address_mode: AddressMode

class UserCreate(UserBase):
    password: str
    phone: str = Field(pattern=r"^[0-9]{10}$")

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(UserBase):
    user_id: int

    class Config:
        from_attributes = True
