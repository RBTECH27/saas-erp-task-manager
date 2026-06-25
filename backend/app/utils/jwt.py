from datetime import datetime, timedelta
from jose import jwt

from app.core.config import SECRET_KEY, ALGORITHM, ACCESS_TOKEN_EXPIRE_MINUTES


# =========================
# JWT SERVICE
# =========================
# Handles creation and decoding of JWT access tokens.


# =========================
# CREATE ACCESS TOKEN
# =========================
def create_access_token(data: dict, expires_minutes: int | None = None):
    """
    Generate a JWT access token with an expiration time.
    """

    to_encode = data.copy()

    expire = datetime.utcnow() + timedelta(
        minutes=expires_minutes or ACCESS_TOKEN_EXPIRE_MINUTES
    )

    to_encode.update({"exp": expire})

    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)


# =========================
# DECODE ACCESS TOKEN
# =========================
def decode_access_token(token: str):
    """
    Decode a JWT token and return its payload.
    """

    return jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])