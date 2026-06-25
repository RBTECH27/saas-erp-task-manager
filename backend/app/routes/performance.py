from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.orm import Session

from app.database import get_db
from app.repositories import performance_repo
from app.schemas.performance_schema import (
    PerformanceCreate,
    PerformanceUpdate,
    PerformanceResponse
)
from app.services import performance_service
from app.core.security import get_current_user

router = APIRouter(prefix="/performance", tags=["Performance"])


# =========================
# ACCESS CONTROL NOTE
# =========================
# Most endpoints are restricted to admin users only.


# =========================
# GET ALL PERFORMANCES (ADMIN ONLY)
# =========================
@router.get("/", response_model=list[PerformanceResponse])
def get_all_performance(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Not authorized")

    return performance_repo.get_all(db)


# =========================
# GET PERFORMANCE RANKING (ADMIN ONLY)
# =========================
@router.get("/ranking", response_model=list[PerformanceResponse])
def get_ranking(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Not authorized")

    return performance_service.get_ranking(db)


# =========================
# GET PERFORMANCE BY EMPLOYEE
# =========================
@router.get("/employee/{employee_id}", response_model=PerformanceResponse)
def get_by_employee(
    employee_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    # Admin can access all, user can access only their own data
    if current_user.role != "admin" and current_user.id != employee_id:
        raise HTTPException(status_code=403, detail="Not authorized")

    perf = performance_repo.get_by_employee(db, employee_id)

    if not perf:
        raise HTTPException(status_code=404, detail="Performance not found")

    return perf


# =========================
# CREATE PERFORMANCE (ADMIN ONLY)
# =========================
@router.post("/", response_model=PerformanceResponse)
def create_performance(
    data: PerformanceCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Not allowed")

    perf = performance_repo.create(db, data)

    # Business rule: compute score after creation
    perf.score = performance_service.calculate_score(perf)

    db.commit()
    db.refresh(perf)

    return perf


# =========================
# UPDATE PERFORMANCE (ADMIN ONLY)
# =========================
@router.put("/{performance_id}", response_model=PerformanceResponse)
def update_performance(
    performance_id: int,
    data: PerformanceUpdate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Not allowed")

    perf = performance_repo.update(db, performance_id, data)

    if not perf:
        raise HTTPException(status_code=404, detail="Not found")

    # Recalculate score after update
    perf.score = performance_service.calculate_score(perf)

    db.commit()
    db.refresh(perf)

    return perf


# =========================
# DELETE PERFORMANCE (ADMIN ONLY)
# =========================
@router.delete("/{performance_id}")
def delete_performance(
    performance_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Not allowed")

    performance_repo.delete(db, performance_id)

    return {"deleted": True}