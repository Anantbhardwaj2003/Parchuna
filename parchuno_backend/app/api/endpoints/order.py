from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.api.auth import get_current_user
from app.db.database import get_db
from app.models.user import User
from app.models.order import Order
from app.schemas.order import OrderCreate, OrderResponse

router = APIRouter()
MINIMUM_ORDER_VALUE = 200

@router.post("/", response_model=OrderResponse)
def create_order(
    order: OrderCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    if order.subtotal < MINIMUM_ORDER_VALUE:
        raise HTTPException(
            status_code=400,
            detail=f"Minimum order value is ₹{MINIMUM_ORDER_VALUE}",
        )

    db_order = Order(
        order_id=order.order_id,
        date=order.date,
        placed_time=order.placed_time,
        status=order.status,
        subtotal=order.subtotal,
        delivery_fee=order.delivery_fee,
        discount=order.discount,
        total=order.total,
        items=order.items,
        rider_name=order.rider_name,
        rider_vehicle=order.rider_vehicle,
        rider_phone=order.rider_phone,
        eta=order.eta,
        payment_method=order.payment_method,
        user_id=current_user.user_id
    )
    db.add(db_order)
    db.commit()
    db.refresh(db_order)
    return db_order

@router.get("/pending", response_model=list[OrderResponse])
def get_pending_orders(db: Session = Depends(get_db)):
    # Returns all orders that have been placed and confirmed, but not yet accepted by a rider
    return db.query(Order).filter(Order.status == 'Confirmed').all()

@router.get("/user/{user_id}", response_model=list[OrderResponse])
def get_user_orders(
    user_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    if current_user.user_id != user_id:
        raise HTTPException(status_code=404, detail="Orders not found")
    # Returns all orders placed by a specific user, newest first
    return db.query(Order).filter(Order.user_id == user_id).order_by(Order.id.desc()).all()
