from pydantic import BaseModel
from datetime import datetime
from typing import Any

class OrderCreate(BaseModel):
    order_id: str
    date: datetime
    placed_time: str
    status: str
    subtotal: float
    delivery_fee: float
    discount: float
    total: float
    items: Any
    rider_name: str | None = None
    rider_vehicle: str | None = None
    rider_phone: str | None = None
    eta: str
    payment_method: str
    user_id: int | None = None

class OrderResponse(OrderCreate):
    id: int
    customer_name: str | None = None
    customer_email: str | None = None
    customer_phone: str | None = None
    delivery_address: str | None = None

    class Config:
        from_attributes = True
