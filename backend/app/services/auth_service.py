from sqlalchemy.orm import Session
from app.models.user import User
from app.core.security import hash_password


# =========================
# USER SERVICE
# =========================
# Handles business logic related to user management.

def register_user(db: Session, name: str, email: str, password: str):
    """
    Create a new user with hashed password and persist it in database.
    """

    try:
        # Hash password before storing it
        hashed_password = hash_password(password)

        # Create user instance
        user = User(
            name=name,
            email=email,
            hashed_password=hashed_password
        )

        # Persist user in database
        db.add(user)
        db.commit()
        db.refresh(user)

        return user

    except Exception:
        # Rollback transaction in case of failure
        db.rollback()
        raise