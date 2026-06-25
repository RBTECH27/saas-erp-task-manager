from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.project import Project
from app.schemas.project import ProjectCreate, ProjectUpdate
from app.dependencies.current_user import get_current_user

router = APIRouter(prefix="/projects", tags=["Projects"])


# =========================
# ACCESS CONTROL RULE
# =========================
# Users can only access their own projects.


# =========================
# CREATE PROJECT
# =========================
@router.post("/")
def create_project(
    project: ProjectCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    # Project is automatically assigned to the authenticated user
    new_project = Project(
        name=project.name,
        description=project.description,
        budget=project.budget,
        status=project.status,
        start_date=project.start_date,
        end_date=project.end_date,
        user_id=current_user.id
    )

    db.add(new_project)
    db.commit()
    db.refresh(new_project)

    return new_project


# =========================
# GET USER PROJECTS
# =========================
@router.get("/")
def get_projects(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    return db.query(Project)\
        .filter(Project.user_id == current_user.id)\
        .all()


# =========================
# GET PROJECT BY ID
# =========================
@router.get("/{project_id}")
def get_project(
    project_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    project = db.query(Project).filter(Project.id == project_id).first()

    if not project:
        raise HTTPException(status_code=404, detail="Project not found")

    if project.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    return project


# =========================
# UPDATE PROJECT
# =========================
@router.put("/{project_id}")
def update_project(
    project_id: int,
    project: ProjectUpdate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    db_project = db.query(Project).filter(Project.id == project_id).first()

    if not db_project:
        raise HTTPException(status_code=404, detail="Project not found")

    if db_project.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    # Partial update (only provided fields are updated)
    for field, value in project.dict(exclude_unset=True).items():
        setattr(db_project, field, value)

    db.commit()
    db.refresh(db_project)

    return db_project


# =========================
# DELETE PROJECT
# =========================
@router.delete("/{project_id}")
def delete_project(
    project_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    project = db.query(Project).filter(Project.id == project_id).first()

    if not project:
        raise HTTPException(status_code=404, detail="Project not found")

    if project.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    db.delete(project)
    db.commit()

    return {"message": "Project deleted successfully"}