from sqlalchemy import Column, Integer, String, Text, Float, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime

from app.database import Base


# =========================
# PURCHASE REQUEST MODEL
# =========================
class PurchaseRequest(Base):
    """
    Represents a purchase request created by a user and optionally linked to a project.
    """

    __tablename__ = "purchase_requests"

    id = Column(Integer, primary_key=True, index=True)

    # Request information
    title = Column(String, nullable=False)
    description = Column(Text, nullable=True)

    # Financial amount
    amount = Column(Float, nullable=False, default=0.0)

    # Workflow status (pending, approved, rejected, paid)
    status = Column(String, default="pending")

    # Priority level (low, medium, high, urgent)
    priority = Column(String, default="medium")

    # Creator of the request
    user_id = Column(Integer, ForeignKey("users.id"))
    user = relationship("User", backref="purchase_requests")

    # Optional project linkage
    project_id = Column(Integer, ForeignKey("projects.id"), nullable=True)
    project = relationship("Project", backref="purchase_requests")

    # Creation timestamp
    created_at = Column(DateTime, default=datetime.utcnow)