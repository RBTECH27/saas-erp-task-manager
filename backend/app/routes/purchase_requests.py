from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.purchase_request import PurchaseRequest
from app.schemas.purchase_request import PurchaseRequestCreate, PurchaseRequestUpdate
from app.dependencies.current_user import get_current_user

router = APIRouter(prefix="/purchase-requests", tags=["Purchase Requests"])


# =========================
# ACCESS CONTROL RULE
# =========================
# Users can only manage their own purchase requests.


# =========================
# CREATE PURCHASE REQUEST
# =========================
@router.post("/")
def create_purchase_request(
    pr: PurchaseRequestCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    # Business rule: requests are always owned by the authenticated user
    new_pr = PurchaseRequest(
        title=pr.title,
        description=pr.description,
        amount=pr.amount,
        status=pr.status or "pending",
        priority=pr.priority or "medium",
        user_id=current_user.id,
        project_id=pr.project_id
    )

    db.add(new_pr)
    db.commit()
    db.refresh(new_pr)

    return new_pr


# =========================
# GET USER PURCHASE REQUESTS
# =========================
@router.get("/")
def get_purchase_requests(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    return db.query(PurchaseRequest)\
        .filter(PurchaseRequest.user_id == current_user.id)\
        .all()


# =========================
# UPDATE PURCHASE REQUEST
# =========================
@router.put("/{pr_id}")
def update_purchase_request(
    pr_id: int,
    pr: PurchaseRequestUpdate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    db_pr = db.query(PurchaseRequest).filter(PurchaseRequest.id == pr_id).first()

    if not db_pr:
        raise HTTPException(status_code=404, detail="Purchase request not found")

    if db_pr.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    # Partial update (only provided fields are modified)
    for field, value in pr.dict(exclude_unset=True).items():
        setattr(db_pr, field, value)

    db.commit()
    db.refresh(db_pr)

    return db_pr


# =========================
# DELETE PURCHASE REQUEST
# =========================
@router.delete("/{pr_id}")
def delete_purchase_request(
    pr_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    db_pr = db.query(PurchaseRequest).filter(PurchaseRequest.id == pr_id).first()

    if not db_pr:
        raise HTTPException(status_code=404, detail="Purchase request not found")

    if db_pr.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    db.delete(db_pr)
    db.commit()

    return {"message": "Purchase request deleted successfully"}