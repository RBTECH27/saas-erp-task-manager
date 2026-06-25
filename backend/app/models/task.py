from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship

from app.database import Base


# =========================
# TASK MODEL
# =========================
class Task(Base):
    """
    Represents a task assigned to a user and linked to a project.
    """

    __tablename__ = "tasks"

    id = Column(Integer, primary_key=True, index=True)

    # Task information
    title = Column(String, nullable=False)
    description = Column(String)

    # Task workflow
    status = Column(String, default="todo")
    priority = Column(String, default="medium")

    # Relationships
    project_id = Column(Integer, ForeignKey("projects.id"))
    user_id = Column(Integer, ForeignKey("users.id"))

    project = relationship("Project")
    user = relationship("User")