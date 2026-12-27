import base64
import binascii
import hashlib
import hmac
import time

import bcrypt
from fastapi import APIRouter, Depends, HTTPException, Request, Response
from sqlalchemy import func, text
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from app.api.auth import COOKIE_SAMESITE, COOKIE_SECURE, SESSION_SECRET
from app.db.database import get_db
from app.models.admin import Admin
from app.models.order import Order
from app.models.user import User
from app.schemas.admin import AdminLogin, AdminResponse, OrderStatusUpdate
from app.schemas.order import OrderResponse

router = APIRouter()
ADMIN_COOKIE_NAME = "parchuno_admin_session"
ADMIN_SESSION_MAX_AGE = 60 * 60 * 4
PASSWORD_HASH_ITERATIONS = 600_000
ORDER_STATUSES = ("Confirmed", "Packed", "On the way", "Delivered")
ALLOWED_STATUS_TRANSITIONS = {
    "Confirmed": "Packed",
    "Packed": "On the way",
    "On the way": "Delivered",
}


def _create_admin_token(admin_id: int) -> str:
    expires_at = int(time.time()) + ADMIN_SESSION_MAX_AGE
    payload = f"{admin_id}:{expires_at}".encode()
    signature = hmac.new(SESSION_SECRET.encode(), payload, hashlib.sha256).digest()
    payload_token = base64.urlsafe_b64encode(payload).decode().rstrip("=")
    signature_token = base64.urlsafe_b64encode(signature).decode().rstrip("=")
    return f"{payload_token}.{signature_token}"


def _read_admin_token(token: str) -> int | None:
    try:
        payload_token, signature_token = token.split(".", 1)
        payload = base64.urlsafe_b64decode(
            payload_token + "=" * (-len(payload_token) % 4)
        )
        signature = base64.urlsafe_b64decode(
            signature_token + "=" * (-len(signature_token) % 4)
        )
        expected_signature = hmac.new(
            SESSION_SECRET.encode(), payload, hashlib.sha256
        ).digest()
        if not hmac.compare_digest(signature, expected_signature):
            return None

        admin_id, expires_at = payload.decode().split(":", 1)
        if int(expires_at) <= int(time.time()):
            return None
        return int(admin_id)
    except (ValueError, UnicodeDecodeError, binascii.Error):
        return None


def verify_admin_password(password: str, stored_hash: str) -> bool:
    if stored_hash.startswith(("$2a$", "$2b$", "$2y$")):
        try:
            return bcrypt.checkpw(password.encode(), stored_hash.encode())
        except ValueError:
            return False

    try:
        algorithm, iterations, salt_hex, hash_hex = stored_hash.split("$", 3)
        if algorithm != "pbkdf2_sha256":
            return False
        candidate = hashlib.pbkdf2_hmac(
            "sha256", password.encode(), bytes.fromhex(salt_hex), int(iterations)
        )
        return hmac.compare_digest(candidate.hex(), hash_hex)
    except (ValueError, TypeError):
        return False


def get_current_admin(
    request: Request,
    db: Session = Depends(get_db),
) -> Admin:
    token = request.cookies.get(ADMIN_COOKIE_NAME)
    admin_id = _read_admin_token(token) if token else None
    if admin_id is None:
        raise HTTPException(status_code=401, detail="Admin authentication required")

    admin = db.query(Admin).filter(Admin.admin_id == admin_id).first()
    if admin is None:
        raise HTTPException(status_code=401, detail="Admin authentication required")
    return admin


@router.post("/login", response_model=AdminResponse)
def login_admin(
    credentials: AdminLogin,
    response: Response,
    db: Session = Depends(get_db),
):
    admin = db.query(Admin).filter(Admin.username == credentials.username).first()
    if not admin or not verify_admin_password(credentials.password, admin.password_hash):
        raise HTTPException(status_code=401, detail="Invalid username or password")

    response.set_cookie(
        key=ADMIN_COOKIE_NAME,
        value=_create_admin_token(admin.admin_id),
        max_age=ADMIN_SESSION_MAX_AGE,
        httponly=True,
        secure=COOKIE_SECURE,
        samesite=COOKIE_SAMESITE,
        path="/",
    )
    return admin


@router.get("/me", response_model=AdminResponse)
def get_admin_profile(admin: Admin = Depends(get_current_admin)):
    return admin


@router.post("/logout", status_code=204)
def logout_admin(response: Response):
    response.delete_cookie(
        key=ADMIN_COOKIE_NAME,
        httponly=True,
        secure=COOKIE_SECURE,
        samesite=COOKIE_SAMESITE,
        path="/",
    )


@router.get("/orders", response_model=list[OrderResponse])
def get_admin_orders(
    db: Session = Depends(get_db),
    admin: Admin = Depends(get_current_admin),
):
    orders = (
        db.query(Order, User)
        .outerjoin(User, Order.user_id == User.user_id)
        .order_by(Order.date.desc(), Order.id.desc())
        .all()
    )
    return [_admin_order_response(order, user) for order, user in orders]


def _admin_order_response(order: Order, user: User | None) -> dict:
    response = OrderResponse.model_validate(order).model_dump()
    response.update(
        customer_name=f"{user.first_name or ''} {user.last_name or ''}".strip() if user else None,
        customer_email=user.email if user else None,
        customer_phone=user.phone if user else None,
        delivery_address=user.address_line if user else None,
    )
    return response


@router.get("/order-status-counts")
def get_order_status_counts(
    db: Session = Depends(get_db),
    admin: Admin = Depends(get_current_admin),
):
    counts = {status: 0 for status in ORDER_STATUSES}
    rows = db.query(Order.status, func.count(Order.id)).group_by(Order.status).all()
    for status, count in rows:
        if status in counts:
            counts[status] = count
    return counts


@router.patch("/orders/{order_id}/status", response_model=OrderResponse)
def update_order_status(
    order_id: str,
    update: OrderStatusUpdate,
    db: Session = Depends(get_db),
    admin: Admin = Depends(get_current_admin),
):
    order = (
        db.query(Order)
        .filter(Order.order_id == order_id)
        .with_for_update()
        .first()
    )
    if order is None:
        raise HTTPException(status_code=404, detail="Order not found")

    expected_status = ALLOWED_STATUS_TRANSITIONS.get(order.status)
    if update.new_status != expected_status:
        raise HTTPException(
            status_code=409,
            detail=f"Cannot move an order from {order.status} to {update.new_status}",
        )

    try:
        db.execute(
            text("CALL public.update_order_status(:order_id, :new_status, :admin_name)"),
            {
                "order_id": order_id,
                "new_status": update.new_status,
                "admin_name": admin.username,
            },
        )
        db.commit()
        db.refresh(order)
    except SQLAlchemyError as error:
        db.rollback()
        raise HTTPException(
            status_code=409,
            detail="The database rejected the order status update. Refresh and try again.",
        ) from error

    user = db.query(User).filter(User.user_id == order.user_id).first() if order.user_id else None
    return _admin_order_response(order, user)