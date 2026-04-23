"""
StudyBridge Backend — Pydantic Schemas: User & Profile
"""

from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime


class UserProfileCreate(BaseModel):
    current_degree: Optional[str] = None
    current_year: Optional[str] = None
    university_name: Optional[str] = None
    gpa: Optional[float] = None
    gpa_scale: float = 10.0
    field_of_study: Optional[str] = None
    gre_score: Optional[int] = None
    gre_verbal: Optional[int] = None
    gre_quant: Optional[int] = None
    gre_awa: Optional[float] = None
    ielts_score: Optional[float] = None
    toefl_score: Optional[int] = None
    work_experience_years: float = 0
    internship_count: int = 0
    research_papers: int = 0
    extracurricular_score: int = 0
    target_countries: List[str] = []
    target_programs: List[str] = []
    preferred_intake: Optional[str] = None
    budget_min: Optional[float] = None
    budget_max: Optional[float] = None
    career_goals: Optional[str] = None
    timeline: Optional[str] = None


class UserProfileResponse(UserProfileCreate):
    id: str
    user_id: str
    completion_percentage: int = 0
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class UserResponse(BaseModel):
    id: str
    email: str
    name: str
    phone: Optional[str] = None
    avatar_url: Optional[str] = None
    auth_provider: str
    is_active: bool
    created_at: datetime
    profile: Optional[UserProfileResponse] = None

    class Config:
        from_attributes = True


class OnboardingRequest(BaseModel):
    """5-question onboarding flow."""
    current_degree: str
    current_year: str
    target_countries: List[str]
    target_programs: List[str]
    budget_min: Optional[float] = None
    budget_max: Optional[float] = None
    timeline: Optional[str] = None
