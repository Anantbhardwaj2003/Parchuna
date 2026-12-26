from sqlalchemy import Column, DateTime, Integer, String, Float, JSON
from app.db.database import Base

class Order(Base):
    __tablename__ = "orders"

    id = Column(Integer, primary_key=True, index=True)
    order_id = Column(String, unique=True, index=True)
    date = Column(DateTime(timezone=True))
    placed_time = Column(String)
    status = Column(String)
    subtotal = Column(Float)
    delivery_fee = Column(Float)
    discount = Column(Float)
    total = Column(Float)
    items = Column(JSON)
    rider_name = Column(String, nullable=True)
    rider_vehicle = Column(String, nullable=True)
    rider_phone = Column(String, nullable=True)
    eta = Column(String)
    payment_method = Column(String)
    user_id = Column(Integer, index=True, nullable=True)
