"""
StudyBridge Backend — Models Package
Imports all models so SQLAlchemy can discover them for table creation.
"""

from app.models.user import User, UserProfile
from app.models.journey import JourneyStage, UniversityWishlist, Application
from app.models.loan import LoanApplication
from app.models.chat import ChatSession
from app.models.gamification import UserStreak, UserBadge
from app.models.nudge import NudgeLog

__all__ = [
    "User",
    "UserProfile",
    "JourneyStage",
    "UniversityWishlist",
    "Application",
    "LoanApplication",
    "ChatSession",
    "UserStreak",
    "UserBadge",
    "NudgeLog",
]
