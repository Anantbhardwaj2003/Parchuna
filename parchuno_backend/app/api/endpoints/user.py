import hashlib
import hmac
import secrets

from fastapi import APIRouter, Depends, HTTPException, Response
from sqlalchemy.orm import Session
from app.api.auth import clear_session_cookie, get_current_user, set_session_cookie
from app.schemas.user import UserCreate, UserResponse, UserLogin
from app.models.user import User
from app.db.database import get_db

router = APIRouter()
PASSWORD_HASH_ITERATIONS = 600_000

def get_password_hash(password: str):
    salt = secrets.token_bytes(16)
    password_hash = hashlib.pbkdf2_hmac(
        "sha256", password.encode(), salt, PASSWORD_HASH_ITERATIONS
    )
    return f"pbkdf2_sha256${PASSWORD_HASH_ITERATIONS}${salt.hex()}${password_hash.hex()}"


def verify_password(password: str, stored_hash: str) -> tuple[bool, bool]:
    if stored_hash.endswith("notreallyhashed"):
        legacy_hash = password + "notreallyhashed"
        return hmac.compare_digest(legacy_hash, stored_hash), True

    try:
        algorithm, iterations, salt_hex, hash_hex = stored_hash.split("$", 3)
        if algorithm != "pbkdf2_sha256":
            return False, False
        candidate = hashlib.pbkdf2_hmac(
            "sha256", password.encode(), bytes.fromhex(salt_hex), int(iterations)
        )
        return hmac.compare_digest(candidate.hex(), hash_hex), False
    except (ValueError, TypeError):
        return False, False


@router.post("/login", response_model=UserResponse)
def login_user(user: UserLogin, response: Response, db: Session = Depends(get_db)):
    db_user = db.query(User).filter(User.email == user.email).first()
    if not db_user:
        raise HTTPException(status_code=400, detail="Invalid email or password")

    password_valid, is_legacy_hash = verify_password(user.password, db_user.hashed_password)
    if not password_valid:
        raise HTTPException(status_code=400, detail="Invalid email or password")

    if is_legacy_hash:
        db_user.hashed_password = get_password_hash(user.password)
        db.commit()

    set_session_cookie(response, db_user.user_id)
    return db_user


@router.post("/register", response_model=UserResponse)
def register_user(user: UserCreate, response: Response, db: Session = Depends(get_db)):
    db_user = db.query(User).filter(User.email == user.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_password = get_password_hash(user.password)
    new_user = User(
        first_name=user.first_name,
        last_name=user.last_name,
        email=user.email,
        phone=user.phone,
        hashed_password=hashed_password,
        address_line=user.address_line,
        address_mode=user.address_mode
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    set_session_cookie(response, new_user.user_id)
    return new_user


@router.get("/me", response_model=UserResponse)
def get_current_user_profile(current_user: User = Depends(get_current_user)):
    return current_user


@router.post("/logout", status_code=204)
def logout_user(response: Response):
    clear_session_cookie(response)


@router.get("/{user_id}", response_model=UserResponse)
def get_user(user_id: int, current_user: User = Depends(get_current_user)):
    if current_user.user_id != user_id:
        raise HTTPException(status_code=404, detail="User not found")
    return current_user
