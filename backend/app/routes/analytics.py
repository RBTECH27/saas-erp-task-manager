from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.task import Task
from app.models.project import Project
from app.models.purchase_request import PurchaseRequest
from app.models.performance import Performance
from app.models.user import User

router = APIRouter(prefix="/analytics", tags=["Analytics"])


# =========================
# TASK ANALYTICS
# =========================
@router.get("/tasks")
def get_tasks_analytics(db: Session = Depends(get_db)):
    """Return task distribution by status."""

    return {
        "todo": db.query(Task).filter(Task.status == "todo").count(),
        "in_progress": db.query(Task).filter(Task.status == "in_progress").count(),
        "done": db.query(Task).filter(Task.status == "done").count()
    }


# =========================
# PROJECT ANALYTICS
# =========================
@router.get("/projects")
def get_projects_analytics(db: Session = Depends(get_db)):
    """Return project status distribution."""

    return {
        "active": db.query(Project).filter(Project.status == "active").count(),
        "completed": db.query(Project).filter(Project.status == "completed").count()
    }


# =========================
# PURCHASE REQUEST ANALYTICS
# =========================
@router.get("/purchase-requests")
def get_purchase_request_analytics(db: Session = Depends(get_db)):
    """Return purchase request status distribution."""

    return {
        "pending": db.query(PurchaseRequest).filter(PurchaseRequest.status == "pending").count(),
        "approved": db.query(PurchaseRequest).filter(PurchaseRequest.status == "approved").count(),
        "rejected": db.query(PurchaseRequest).filter(PurchaseRequest.status == "rejected").count(),
        "paid": db.query(PurchaseRequest).filter(PurchaseRequest.status == "paid").count()
    }


# =========================
# PERFORMANCE ANALYTICS
# =========================
@router.get("/performance")
def get_performance_analytics(db: Session = Depends(get_db)):
    """Return aggregated performance metrics."""

    performances = db.query(Performance).all()

    if not performances:
        return {
            "on_time": 0,
            "late": 0,
            "failed": 0,
            "avg_score": 0
        }

    return {
        "on_time": sum(p.completed_on_time or 0 for p in performances),
        "late": sum(p.completed_late or 0 for p in performances),
        "failed": sum(p.failed_tasks or 0 for p in performances),
        "avg_score": sum(p.score or 0 for p in performances) / len(performances)
    }


# =========================
# USER ANALYTICS
# =========================
@router.get("/users")
def get_users_analytics(db: Session = Depends(get_db)):
    """Return user role distribution."""

    return {
        "total": db.query(User).count(),
        "admins": db.query(User).filter(User.role == "admin").count(),
        "employees": db.query(User).filter(User.role == "employee").count()
    }