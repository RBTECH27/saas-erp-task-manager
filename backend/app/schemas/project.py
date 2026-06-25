from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime


# =========================
# SHARED MINI SCHEMAS
# =========================
# Lightweight representations used inside project responses.

class UserSimple(BaseModel):
    id: int
    name: str
    email: str

    class Config:
        from_attributes = True


class TaskSimple(BaseModel):
    id: int
    title: str
    status: str
    priority: str

    class Config:
        from_attributes = True


# =========================
# PROJECT BASE SCHEMA
# =========================
# Defines common project fields shared across create/update schemas.

class ProjectBase(BaseModel):
    name: str
    description: Optional[str] = None

    budget: Optional[float] = 0.0
    status: Optional[str] = "active"
    priority: Optional[str] = "medium"

    start_date: Optional[datetime] = None
    end_date: Optional[datetime] = None


# =========================
# CREATE PROJECT
# =========================
class ProjectCreate(ProjectBase):
    """Schema used when creating a new project."""
    pass


# =========================
# UPDATE PROJECT
# =========================
class ProjectUpdate(BaseModel):
    """Schema used for partial project updates."""

    name: Optional[str] = None
    description: Optional[str] = None

    budget: Optional[float] = None
    status: Optional[str] = None
    priority: Optional[str] = None

    start_date: Optional[datetime] = None
    end_date: Optional[datetime] = None


# =========================
# PROJECT RESPONSE SCHEMA
# =========================
# Full representation returned by API.

class Project(ProjectBase):
    id: int
    created_at: datetime
    updated_at: datetime

    # Relationships included in API response
    users: List[UserSimple] = []
    tasks: List[TaskSimple] = []

    class Config:
        from_attributes = True