from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.task import Task
from app.schemas.task import TaskCreate, TaskUpdate
from app.dependencies.current_user import get_current_user

router = APIRouter(prefix="/tasks", tags=["Tasks"])


# =========================
# ACCESS CONTROL RULE
# =========================
# Users can only access and manage their own tasks.


# =========================
# GET USER TASKS
# =========================
@router.get("/")
def get_tasks(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    return db.query(Task).filter(Task.user_id == current_user.id).all()


# =========================
# CREATE TASK
# =========================
@router.post("/")
def create_task(
    task: TaskCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    # Task is always linked to the authenticated user
    new_task = Task(
        title=task.title,
        description=task.description,
        status=task.status or "todo",
        priority=task.priority or "medium",
        project_id=task.project_id,
        user_id=current_user.id
    )

    db.add(new_task)
    db.commit()
    db.refresh(new_task)

    return new_task


# =========================
# UPDATE TASK
# =========================
@router.put("/{task_id}")
def update_task(
    task_id: int,
    task: TaskUpdate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    db_task = db.query(Task).filter(Task.id == task_id).first()

    if not db_task:
        raise HTTPException(status_code=404, detail="Task not found")

    if db_task.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    # Partial update (only provided fields are updated)
    for field, value in task.dict(exclude_unset=True).items():
        setattr(db_task, field, value)

    db.commit()
    db.refresh(db_task)

    return db_task


# =========================
# DELETE TASK
# =========================
@router.delete("/{task_id}")
def delete_task(
    task_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    db_task = db.query(Task).filter(Task.id == task_id).first()

    if not db_task:
        raise HTTPException(status_code=404, detail="Task not found")

    if db_task.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    db.delete(db_task)
    db.commit()

    return {"message": "Task deleted successfully"}