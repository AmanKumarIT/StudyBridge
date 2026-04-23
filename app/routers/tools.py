"""
StudyBridge Backend — Router: Timeline + Gamification
"""

from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import get_db
from app.core.security import get_current_user_id
from app.schemas.chat import TimelineRequest, TimelineResponse, GamificationStatus
from app.services import timeline_service, gamification_service

router = APIRouter(tags=["Tools"])


@router.post("/timeline/generate", response_model=TimelineResponse)
async def generate_timeline(
    data: TimelineRequest, user_id: str = Depends(get_current_user_id),
):
    return timeline_service.generate_timeline(data)


@router.get("/gamification/status", response_model=GamificationStatus)
async def get_gamification_status(
    user_id: str = Depends(get_current_user_id), db: AsyncSession = Depends(get_db),
):
    return await gamification_service.get_status(db, user_id)


@router.post("/gamification/checkin")
async def daily_checkin(
    user_id: str = Depends(get_current_user_id), db: AsyncSession = Depends(get_db),
):
    return await gamification_service.checkin(db, user_id)
