from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.user import User

router = APIRouter(tags=["Users"])


# =========================
# USERS ENDPOINTS
# =========================
# Simple user read-only endpoints (admin/debug purpose)


# =========================
# GET ALL USERS
# =========================
@router.get("/users")
def get_users(db: Session = Depends(get_db)):
    users = db.query(User).all()

    return [
        {
            "id": u.id,
            "name": u.name,
            "email": u.email,
            "role": u.role
        }
        for u in users
    ]


# =========================
# GET USER BY ID
# =========================
@router.get("/users/{user_id}")
def get_user(user_id: int, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()

    if not user:
        return {"message": "User not found"}

    return {
        "id": user.id,
        "name": user.name,
        "email": user.email,
        "role": user.role
    }