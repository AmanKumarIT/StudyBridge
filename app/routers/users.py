"""
StudyBridge Backend — Router: Users & Profile
"""

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import get_db
from app.core.security import get_current_user_id
from app.schemas.user import UserProfileCreate, UserProfileResponse, UserResponse, OnboardingRequest
from app.services import user_service

router = APIRouter(prefix="/users", tags=["Users"])


@router.get("/me", response_model=UserResponse)
async def get_me(user_id: str = Depends(get_current_user_id), db: AsyncSession = Depends(get_db)):
    try:
        user = await user_service.get_user_with_profile(db, user_id)
        return user
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))


@router.put("/me/profile", response_model=UserProfileResponse)
async def update_profile(
    data: UserProfileCreate,
    user_id: str = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db),
):
    return await user_service.update_profile(db, user_id, data)


@router.post("/me/onboarding", response_model=UserProfileResponse)
async def complete_onboarding(
    data: OnboardingRequest,
    user_id: str = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db),
):
    return await user_service.complete_onboarding(db, user_id, data)


@router.get("/me/journey")
async def get_journey(user_id: str = Depends(get_current_user_id), db: AsyncSession = Depends(get_db)):
    try:
        journey = await user_service.get_journey(db, user_id)
        return {"stage": journey.stage, "engagement_score": journey.engagement_score,
                "tools_used": journey.tools_used, "last_active": journey.last_active}
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))
