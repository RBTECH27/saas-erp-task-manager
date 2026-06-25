from sqlalchemy.orm import Session

from app.models.performance import Performance
from app.repositories import performance_repo


# =========================
# PERFORMANCE SERVICE
# =========================
# Business logic layer responsible for performance scoring and ranking.


# =========================
# SCORE CALCULATION
# =========================
def calculate_score(performance: Performance) -> int:
    """
    Calculate employee performance score based on task outcomes.
    Business rules:
        +10 → completed on time
        +5  → completed late
        -10 → failed task
    """

    return (
        (performance.completed_on_time * 10)
        + (performance.completed_late * 5)
        - (performance.failed_tasks * 10)
    )


# =========================
# UPDATE SCORE
# =========================
def update_score(db: Session, performance: Performance):
    """Recalculate and persist performance score."""

    performance.score = calculate_score(performance)

    db.commit()
    db.refresh(performance)

    return performance


# =========================
# RECOMPUTE ALL SCORES
# =========================
def recompute_all_scores(db: Session):
    """Recalculate scores for all employees."""

    performances = performance_repo.get_all(db)

    for p in performances:
        p.score = calculate_score(p)

    db.commit()

    return performances


# =========================
# GET RANKING
# =========================
def get_ranking(db: Session):
    """Return ranked list of performances (highest score first)."""

    performances = performance_repo.get_ranking(db)

    for p in performances:
        p.score = calculate_score(p)

    return sorted(performances, key=lambda x: x.score, reverse=True)


# =========================
# UPDATE FROM TASK EVENT
# =========================
def update_from_task_event(
    db: Session,
    employee_id: int,
    on_time: bool = False,
    late: bool = False,
    failed: bool = False
):
    """
    Update performance metrics based on a task event.
    Automatically creates a record if none exists.
    """

    perf = performance_repo.get_by_employee(db, employee_id)

    if not perf:
        perf = Performance(
            employee_id=employee_id,
            total_tasks=0,
            completed_on_time=0,
            completed_late=0,
            failed_tasks=0,
            score=0
        )

        db.add(perf)
        db.commit()
        db.refresh(perf)

    perf.total_tasks += 1

    if on_time:
        perf.completed_on_time += 1
    elif late:
        perf.completed_late += 1
    elif failed:
        perf.failed_tasks += 1

    perf.score = calculate_score(perf)

    db.commit()
    db.refresh(perf)

    return perf