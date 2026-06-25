import os
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

# =========================
# DATABASE CONFIGURATION
# =========================
# PostgreSQL connection URL (env-based for flexibility)
DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "postgresql://postgres:admin@localhost:5432/saas_erp"
)

# SQLAlchemy engine (core database connection)
engine = create_engine(
    DATABASE_URL,
    echo=False  # Disable SQL logs in production-ready code
)

# Session factory (used per request)
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

# Base class for all ORM models
Base = declarative_base()


# =========================
# DATABASE SESSION DEPENDENCY
# =========================
def get_db():
    """
    Provides a database session for FastAPI routes.
    Ensures proper closing of the session after use.
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()