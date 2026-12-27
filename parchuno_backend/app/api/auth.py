import base64
import binascii
import hashlib
import hmac
import os
import secrets
import time

from fastapi import Depends, HTTPException, Request, Response
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.models.user import User

SESSION_COOKIE_NAME = "parchuno_session"
SESSION_MAX_AGE = 60 * 60 * 24 * 7
IS_PRODUCTION = os.getenv("ENVIRONMENT", "development").lower() == "production"
COOKIE_SECURE = os.getenv("COOKIE_SECURE", str(IS_PRODUCTION)).lower() == "true"
COOKIE_SAMESITE = "none" if COOKIE_SECURE else "lax"
SESSION_SECRET = os.getenv("SESSION_SECRET_KEY")

if not SESSION_SECRET:
    if IS_PRODUCTION:
        raise RuntimeError("SESSION_SECRET_KEY must be configured in production")
    SESSION_SECRET = secrets.token_urlsafe(32)


def _create_session_token(user_id: int) -> str:
    expires_at = int(time.time()) + SESSION_MAX_AGE
    payload = f"{user_id}:{expires_at}".encode()
    signature = hmac.new(SESSION_SECRET.encode(), payload, hashlib.sha256).digest()
    payload_token = base64.urlsafe_b64encode(payload).decode().rstrip("=")
    signature_token = base64.urlsafe_b64encode(signature).decode().rstrip("=")
    return f"{payload_token}.{signature_token}"


def _read_session_token(token: str) -> int | None:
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

        user_id, expires_at = payload.decode().split(":", 1)
        if int(expires_at) <= int(time.time()):
            return None
        return int(user_id)
    except (ValueError, UnicodeDecodeError, binascii.Error):
        return None


def set_session_cookie(response: Response, user_id: int) -> None:
    response.set_cookie(
        key=SESSION_COOKIE_NAME,
        value=_create_session_token(user_id),
        max_age=SESSION_MAX_AGE,
        httponly=True,
        secure=COOKIE_SECURE,
        samesite=COOKIE_SAMESITE,
        path="/",
    )


def clear_session_cookie(response: Response) -> None:
    response.delete_cookie(
        key=SESSION_COOKIE_NAME,
        httponly=True,
        secure=COOKIE_SECURE,
        samesite=COOKIE_SAMESITE,
        path="/",
    )


def get_current_user(
    request: Request,
    db: Session = Depends(get_db),
) -> User:
    token = request.cookies.get(SESSION_COOKIE_NAME)
    user_id = _read_session_token(token) if token else None
    if user_id is None:
        raise HTTPException(status_code=401, detail="Authentication required")

    user = db.query(User).filter(User.user_id == user_id).first()
    if user is None:
        raise HTTPException(status_code=401, detail="Authentication required")
    return user