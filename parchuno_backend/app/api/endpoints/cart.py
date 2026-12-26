from fastapi import APIRouter, Depends
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from app.api.auth import get_current_user
from app.db.database import get_db
from app.models.cart import Cart
from app.models.user import User

router = APIRouter()


class CartItemInput(BaseModel):
    product_id: str = Field(min_length=1, max_length=100)
    quantity: int = Field(ge=1, le=99)


class CartUpdate(BaseModel):
    items: list[CartItemInput]


@router.get("/", response_model=CartUpdate)
def get_cart(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    cart = db.query(Cart).filter(Cart.user_id == current_user.user_id).first()
    return {"items": cart.items if cart else []}


@router.put("/", response_model=CartUpdate)
def update_cart(
    payload: CartUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    cart = db.query(Cart).filter(Cart.user_id == current_user.user_id).first()
    if cart is None:
        cart = Cart(user_id=current_user.user_id, items=[])
        db.add(cart)

    cart.items = [item.model_dump() for item in payload.items]
    db.commit()
    return {"items": cart.items}