"""
StudyBridge Backend — Pydantic Schemas: University & Recommendations
"""

from pydantic import BaseModel
from typing import Optional, List


class UniversityInfo(BaseModel):
    id: str
    name: str
    country: str
    city: str
    ranking: Optional[int] = None
    programs: List[str] = []
    tuition_usd: Optional[float] = None
    living_cost_usd: Optional[float] = None
    acceptance_rate: Optional[float] = None
    avg_gre: Optional[int] = None
    avg_gpa: Optional[float] = None
    avg_salary_usd: Optional[float] = None
    description: Optional[str] = None
    website: Optional[str] = None
    logo_url: Optional[str] = None


class UniversityRecommendation(BaseModel):
    university: UniversityInfo
    match_score: float  # 0-100
    admission_probability: Optional[float] = None
    estimated_roi: Optional[float] = None
    key_strengths: List[str] = []
    concerns: List[str] = []


class RecommendationResponse(BaseModel):
    recommendations: List[UniversityRecommendation]
    total_found: int
    filters_applied: dict = {}


class WishlistItemCreate(BaseModel):
    university_id: str
    university_name: str
    program: Optional[str] = None
    country: Optional[str] = None


class WishlistItemResponse(WishlistItemCreate):
    id: str
    user_id: str
    status: str
    match_score: Optional[int] = None
    notes: Optional[str] = None
    created_at: str

    class Config:
        from_attributes = True
