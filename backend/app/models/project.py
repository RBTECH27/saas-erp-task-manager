from sqlalchemy import Column, Integer, String, Float, ForeignKey, Date
from sqlalchemy.orm import relationship

from app.database import Base


# =========================
# PROJECT MODEL
# =========================
class Project(Base):
    """
    Represents a project owned by a user.
    """

    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)

    # Basic project information
    name = Column(String, nullable=False)
    description = Column(String)

    # Financial data
    budget = Column(Float, default=0)

    # Project status (e.g. active, completed)
    status = Column(String, default="active")

    # Timeline
    start_date = Column(Date, nullable=True)
    end_date = Column(Date, nullable=True)

    # Owner of the project
    user_id = Column(Integer, ForeignKey("users.id"))

    owner = relationship("User")