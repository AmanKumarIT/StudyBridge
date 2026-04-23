"""
StudyBridge Backend — Router: Recommendations
"""

from fastapi import APIRouter, Depends, Query
from typing import List, Optional
from app.core.security import get_current_user_id
from app.schemas.university import RecommendationResponse
from app.services import recommendation_service

router = APIRouter(prefix="/recommendations", tags=["Recommendations"])


@router.get("/universities", response_model=RecommendationResponse)
async def get_university_recommendations(
    countries: Optional[str] = Query(None, description="Comma-separated country list"),
    programs: Optional[str] = Query(None, description="Comma-separated program list"),
    budget_max: Optional[float] = None,
    gpa: Optional[float] = None,
    gre_score: Optional[int] = None,
    limit: int = Query(10, ge=1, le=50),
    user_id: str = Depends(get_current_user_id),
):
    country_list = countries.split(",") if countries else None
    program_list = programs.split(",") if programs else None
    return recommendation_service.get_recommendations(
        target_countries=country_list, target_programs=program_list,
        budget_max=budget_max, gpa=gpa, gre_score=gre_score, limit=limit,
    )
