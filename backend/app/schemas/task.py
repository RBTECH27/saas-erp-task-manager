from pydantic import BaseModel
from typing import Optional


# =========================
# BASE TASK SCHEMA
# =========================
# Shared fields used across task-related schemas.

class TaskBase(BaseModel):
    title: str
    description: Optional[str] = None
    status: Optional[str] = "todo"
    priority: Optional[str] = "medium"


# =========================
# CREATE TASK
# =========================
# Schema used when creating a new task.

class TaskCreate(TaskBase):
    project_id: Optional[int] = None


# =========================
# UPDATE TASK
# =========================
# Schema used for partial updates of a task.

class TaskUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    status: Optional[str] = None
    priority: Optional[str] = None