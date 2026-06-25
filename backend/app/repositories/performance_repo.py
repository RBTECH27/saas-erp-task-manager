from sqlalchemy.orm import Session
from app.models.performance import Performance


# =========================
# PERFORMANCE REPOSITORY
# Handles database operations for employee performance
# =========================


# =========================
# GET ALL PERFORMANCE RECORDS
# =========================
def get_all(db: Session):
    """Return all performance records."""
    return db.query(Performance).all()


# =========================
# GET PERFORMANCE BY ID
# =========================
def get_by_id(db: Session, performance_id: int):
    """Retrieve a performance record by its ID."""
    return db.query(Performance).filter(
        Performance.id == performance_id
    ).first()


# =========================
# GET PERFORMANCE BY EMPLOYEE
# =========================
def get_by_employee(db: Session, employee_id: int):
    """Retrieve performance record for a specific employee."""
    return db.query(Performance).filter(
        Performance.employee_id == employee_id
    ).first()


# =========================
# CREATE PERFORMANCE RECORD
# =========================
def create(db: Session, performance_data):
    """Create a new performance record."""
    performance = Performance(**performance_data.dict())

    db.add(performance)
    db.commit()
    db.refresh(performance)

    return performance


# =========================
# UPDATE PERFORMANCE RECORD
# =========================
def update(db: Session, performance_id: int, data):
    """Update an existing performance record."""

    performance = get_by_id(db, performance_id)

    if not performance:
        return None

    updates = data.dict(exclude_unset=True)

    for key, value in updates.items():
        setattr(performance, key, value)

    db.commit()
    db.refresh(performance)

    return performance


# =========================
# DELETE PERFORMANCE RECORD
# =========================
def delete(db: Session, performance_id: int):
    """Delete a performance record."""

    performance = get_by_id(db, performance_id)

    if not performance:
        return None

    db.delete(performance)
    db.commit()

    return performance


# =========================
# GET PERFORMANCE RANKING
# =========================
def get_ranking(db: Session):
    """Return all performances ordered by score (descending)."""

    return db.query(Performance).order_by(
        Performance.score.desc()
    ).all()