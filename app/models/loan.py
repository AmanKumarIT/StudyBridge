"""
StudyBridge Backend — SQLAlchemy ORM Models: Loan Application
"""

from datetime import datetime, timezone
from sqlalchemy import String, Text, Float, Integer, DateTime, JSON, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.core.database import Base
from app.models.user import generate_uuid, utc_now


class LoanApplication(Base):
    __tablename__ = "loan_applications"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=generate_uuid)
    user_id: Mapped[str] = mapped_column(String(36), ForeignKey("users.id"), nullable=False)

    # Loan details
    amount: Mapped[float] = mapped_column(Float, nullable=False)
    currency: Mapped[str] = mapped_column(String(10), default="INR")
    partner_id: Mapped[str] = mapped_column(String(100), nullable=True)
    partner_name: Mapped[str] = mapped_column(String(255), nullable=True)

    # Eligibility
    eligibility_score: Mapped[int] = mapped_column(Integer, nullable=True)
    eligibility_band: Mapped[str] = mapped_column(String(20), nullable=True)  # high | medium | low

    # Offer details
    interest_rate: Mapped[float] = mapped_column(Float, nullable=True)
    tenure_months: Mapped[int] = mapped_column(Integer, nullable=True)
    emi_amount: Mapped[float] = mapped_column(Float, nullable=True)
    processing_fee: Mapped[float] = mapped_column(Float, nullable=True)
    offer_details: Mapped[dict] = mapped_column(JSON, nullable=True)

    # Application
    status: Mapped[str] = mapped_column(String(50), default="draft")
    # draft | submitted | under_review | approved | rejected | disbursed
    applicant_details: Mapped[dict] = mapped_column(JSON, nullable=True)
    co_applicant_details: Mapped[dict] = mapped_column(JSON, nullable=True)
    documents: Mapped[dict] = mapped_column(JSON, default=list)
    university_name: Mapped[str] = mapped_column(String(255), nullable=True)
    program: Mapped[str] = mapped_column(String(255), nullable=True)

    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utc_now)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utc_now, onupdate=utc_now)

    user: Mapped["User"] = relationship(back_populates="loan_applications")
