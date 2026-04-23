"""
StudyBridge Backend — Pydantic Schemas: Predictions (Admission + ROI)
"""

from pydantic import BaseModel, Field
from typing import Optional, List, Dict


class AdmissionPredictionRequest(BaseModel):
    university_id: Optional[str] = None
    university_name: Optional[str] = None
    program: Optional[str] = None
    gpa: float = Field(..., ge=0, le=10)
    gpa_scale: float = 10.0
    gre_score: Optional[int] = Field(None, ge=260, le=340)
    ielts_score: Optional[float] = Field(None, ge=0, le=9)
    toefl_score: Optional[int] = Field(None, ge=0, le=120)
    work_experience_years: float = 0
    research_papers: int = 0
    extracurricular_score: int = Field(0, ge=0, le=10)
    university_tier: int = Field(1, ge=1, le=5)  # 1=top, 5=least selective


class AdmissionPredictionResponse(BaseModel):
    probability: float  # 0-100
    confidence: str  # high | medium | low
    confidence_band: List[float]  # [lower, upper]
    insights: List[str]  # "What's holding you back" SHAP insights
    recommendations: List[str]  # Actionable improvement suggestions
    similar_universities: List[Dict] = []  # Universities with higher acceptance


class ROIRequest(BaseModel):
    university_name: str
    country: str
    program: str
    tuition_total_usd: float
    living_cost_yearly_usd: float = 15000
    program_duration_years: float = 2
    loan_amount_usd: Optional[float] = None
    scholarship_usd: float = 0
    interest_rate: float = 10.0  # % per annum
    loan_tenure_years: int = 10


class ROIResponse(BaseModel):
    total_cost_usd: float
    net_cost_usd: float  # after scholarship
    expected_salary_year1_usd: float
    salary_5year_trajectory: List[float]
    breakeven_year: float
    roi_percentage: float
    emi_monthly_usd: Optional[float] = None
    emi_affordability_ratio: Optional[float] = None  # EMI / expected monthly salary
    currency_inr_equivalent: Dict = {}
