from pydantic import BaseModel
from typing import Optional


# =========================
# PERFORMANCE SCHEMAS
# =========================
# Used to manage employee performance metrics in the system


# =========================
# BASE SCHEMA
# =========================
class PerformanceBase(BaseModel):
    employee_id: int

    total_tasks: int = 0
    completed_on_time: int = 0
    completed_late: int = 0
    failed_tasks: int = 0


# =========================
# CREATE SCHEMA
# =========================
class PerformanceCreate(PerformanceBase):
    # Inherits all required fields for creation
    pass


# =========================
# UPDATE SCHEMA
# =========================
class PerformanceUpdate(BaseModel):
    # Partial update: all fields are optional
    total_tasks: Optional[int] = None
    completed_on_time: Optional[int] = None
    completed_late: Optional[int] = None
    failed_tasks: Optional[int] = None


# =========================
# RESPONSE SCHEMA
# =========================
class PerformanceResponse(PerformanceBase):
    # API response including computed score
    id: int
    score: int

    class Config:
        from_attributes = True