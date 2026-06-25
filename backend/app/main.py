from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import engine, Base

# =========================
# MODELS IMPORT
# =========================
# Ensures tables are registered before create_all()
from app.models.user import User
from app.models.task import Task
from app.models.project import Project
from app.models.purchase_request import PurchaseRequest
from app.models.performance import Performance

# =========================
# ROUTERS IMPORT
# =========================
from app.routes import (
    auth,
    users,
    projects,
    tasks,
    purchase_requests,
    performance,
    analytics
)

# =========================
# DATABASE INITIALIZATION (DEV ONLY)
# =========================
# Creates all tables based on ORM models (development convenience)
Base.metadata.create_all(bind=engine)

# =========================
# FASTAPI APP INIT
# =========================
app = FastAPI(
    title="ERP API",
    version="1.0.0"
)

# =========================
# CORS CONFIGURATION
# =========================
# Allows Angular frontend to communicate with backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:4200",
        "http://127.0.0.1:4200"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# =========================
# API ROUTES REGISTRATION
# =========================
app.include_router(auth.router, prefix="/api")
app.include_router(users.router, prefix="/api")
app.include_router(projects.router, prefix="/api")
app.include_router(tasks.router, prefix="/api")
app.include_router(purchase_requests.router, prefix="/api")
app.include_router(performance.router, prefix="/api")
app.include_router(analytics.router, prefix="/api")

# =========================
# HEALTH CHECK ENDPOINT
# =========================
@app.get("/api")
def health_check():
    """Simple endpoint to verify API is running."""
    return {"message": "ERP API running 🚀"}