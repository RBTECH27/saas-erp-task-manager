from sqlalchemy import Column, Integer, ForeignKey
from sqlalchemy.orm import relationship

from app.database import Base


# =========================
# PERFORMANCE MODEL
# =========================
class Performance(Base):
    """
    Stores employee performance metrics and computed score.
    """

    __tablename__ = "performances"

    id = Column(Integer, primary_key=True, index=True)

    # One-to-one relationship with user
    employee_id = Column(Integer, ForeignKey("users.id"), nullable=False, unique=True)

    # Task tracking metrics
    total_tasks = Column(Integer, default=0)
    completed_on_time = Column(Integer, default=0)
    completed_late = Column(Integer, default=0)
    failed_tasks = Column(Integer, default=0)

    # Computed performance score
    score = Column(Integer, default=0)

    # Relationship with User model
    employee = relationship("User", back_populates="performance")