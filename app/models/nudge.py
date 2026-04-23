"""
StudyBridge Backend — SQLAlchemy ORM Models: Nudge Log
"""

from datetime import datetime, timezone
from sqlalchemy import String, DateTime, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column
from app.core.database import Base
from app.models.user import generate_uuid, utc_now


class NudgeLog(Base):
    __tablename__ = "nudge_logs"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=generate_uuid)
    user_id: Mapped[str] = mapped_column(String(36), ForeignKey("users.id"), nullable=False)
    nudge_type: Mapped[str] = mapped_column(String(50), nullable=False)
    # deadline_alert | content_nudge | progress_nudge | social_proof | loan_readiness
    channel: Mapped[str] = mapped_column(String(20), nullable=False)  # email | push | in_app
    subject: Mapped[str] = mapped_column(String(500), nullable=True)
    content: Mapped[str] = mapped_column(String(2000), nullable=True)
    sent_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utc_now)
    opened_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=True)
    clicked_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=True)
