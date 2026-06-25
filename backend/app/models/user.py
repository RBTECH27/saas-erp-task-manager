from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import relationship

from app.database import Base


# =========================
# USER MODEL
# =========================
class User(Base):
    """
    Represents an application user with authentication and role management.
    """

    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)

    # User identity
    name = Column(String, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)

    # Authentication
    hashed_password = Column(String, nullable=False)

    # Authorization role (employee, admin, etc.)
    role = Column(String, default="employee")

    # One-to-one relationship with performance metrics
    performance = relationship(
        "Performance",
        back_populates="employee",
        uselist=False
    )