from pydantic import BaseModel, EmailStr
from app.models.user import AddressMode

class UserBase(BaseModel):
    first_name: str
    last_name: str
    email: EmailStr
    address_line: str
    address_mode: AddressMode

class UserCreate(UserBase):
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(UserBase):
    user_id: int

    class Config:
        from_attributes = True
