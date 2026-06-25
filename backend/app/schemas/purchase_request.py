from pydantic import BaseModel
from typing import Optional
from datetime import datetime


# =========================
# CREATE PURCHASE REQUEST
# =========================
# Schema used when creating a new purchase request.

class PurchaseRequestCreate(BaseModel):
    title: str
    description: Optional[str] = None
    amount: float

    status: Optional[str] = "pending"
    priority: Optional[str] = "medium"

    project_id: int


# =========================
# UPDATE PURCHASE REQUEST
# =========================
# Schema used for partial updates of a purchase request.

class PurchaseRequestUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    amount: Optional[float] = None
    status: Optional[str] = None
    priority: Optional[str] = None
    project_id: Optional[int] = None


# =========================
# PURCHASE REQUEST RESPONSE
# =========================
# Full API representation of a purchase request.

class PurchaseRequest(BaseModel):
    id: int
    title: str
    description: Optional[str]
    amount: float
    status: str
    priority: str

    project_id: int
    user_id: int
    created_at: datetime

    class Config:
        from_attributes = True