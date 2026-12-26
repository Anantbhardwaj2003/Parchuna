from pydantic import BaseModel, Field
from typing import Literal


class AdminLogin(BaseModel):
    username: str = Field(min_length=1, max_length=100)
    password: str = Field(min_length=1, max_length=256)


class AdminResponse(BaseModel):
    admin_id: int
    username: str

    class Config:
        from_attributes = True


class OrderStatusUpdate(BaseModel):
    new_status: Literal["Packed", "On the way", "Delivered"]