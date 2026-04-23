"""
StudyBridge Backend — SQLAlchemy ORM Models: User & Profile
"""

import uuid
from datetime import datetime, timezone
from sqlalchemy import String, Text, Float, Integer, DateTime, Boolean, JSON, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.core.database import Base


def generate_uuid() -> str:
    return str(uuid.uuid4())


def utc_now() -> datetime:
    return datetime.now(timezone.utc)


class User(Base):
    __tablename__ = "users"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=generate_uuid)
    email: Mapped[str] = mapped_column(String(255), unique=True, nullable=False, index=True)
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    phone: Mapped[str] = mapped_column(String(20), nullable=True)
    hashed_password: Mapped[str] = mapped_column(String(255), nullable=True)  # null for OAuth users
    auth_provider: Mapped[str] = mapped_column(String(20), default="email")  # email | google
    google_id: Mapped[str] = mapped_column(String(255), nullable=True, unique=True)
    avatar_url: Mapped[str] = mapped_column(Text, nullable=True)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utc_now)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utc_now, onupdate=utc_now)

    # Relationships
    profile: Mapped["UserProfile"] = relationship(back_populates="user", uselist=False, cascade="all, delete-orphan")
    journey: Mapped["JourneyStage"] = relationship(back_populates="user", uselist=False, cascade="all, delete-orphan")
    wishlists: Mapped[list["UniversityWishlist"]] = relationship(back_populates="user", cascade="all, delete-orphan")
    applications: Mapped[list["Application"]] = relationship(back_populates="user", cascade="all, delete-orphan")
    loan_applications: Mapped[list["LoanApplication"]] = relationship(back_populates="user", cascade="all, delete-orphan")
    chat_sessions: Mapped[list["ChatSession"]] = relationship(back_populates="user", cascade="all, delete-orphan")
    streaks: Mapped["UserStreak"] = relationship(back_populates="user", uselist=False, cascade="all, delete-orphan")
    badges: Mapped[list["UserBadge"]] = relationship(back_populates="user", cascade="all, delete-orphan")


class UserProfile(Base):
    __tablename__ = "user_profiles"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=generate_uuid)
    user_id: Mapped[str] = mapped_column(String(36), ForeignKey("users.id"), unique=True, nullable=False)

    # Academic
    current_degree: Mapped[str] = mapped_column(String(100), nullable=True)
    current_year: Mapped[str] = mapped_column(String(20), nullable=True)
    university_name: Mapped[str] = mapped_column(String(255), nullable=True)
    gpa: Mapped[float] = mapped_column(Float, nullable=True)
    gpa_scale: Mapped[float] = mapped_column(Float, default=10.0)
    field_of_study: Mapped[str] = mapped_column(String(255), nullable=True)

    # Test Scores
    gre_score: Mapped[int] = mapped_column(Integer, nullable=True)
    gre_verbal: Mapped[int] = mapped_column(Integer, nullable=True)
    gre_quant: Mapped[int] = mapped_column(Integer, nullable=True)
    gre_awa: Mapped[float] = mapped_column(Float, nullable=True)
    ielts_score: Mapped[float] = mapped_column(Float, nullable=True)
    toefl_score: Mapped[int] = mapped_column(Integer, nullable=True)

    # Experience
    work_experience_years: Mapped[float] = mapped_column(Float, default=0)
    internship_count: Mapped[int] = mapped_column(Integer, default=0)
    research_papers: Mapped[int] = mapped_column(Integer, default=0)
    extracurricular_score: Mapped[int] = mapped_column(Integer, default=0)  # 0-10

    # Preferences
    target_countries: Mapped[dict] = mapped_column(JSON, default=list)
    target_programs: Mapped[dict] = mapped_column(JSON, default=list)
    preferred_intake: Mapped[str] = mapped_column(String(20), nullable=True)  # fall | spring
    budget_min: Mapped[float] = mapped_column(Float, nullable=True)
    budget_max: Mapped[float] = mapped_column(Float, nullable=True)
    career_goals: Mapped[str] = mapped_column(Text, nullable=True)
    timeline: Mapped[str] = mapped_column(String(50), nullable=True)

    # Profile completeness
    completion_percentage: Mapped[int] = mapped_column(Integer, default=0)

    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utc_now)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utc_now, onupdate=utc_now)

    # Relationship
    user: Mapped["User"] = relationship(back_populates="profile")
