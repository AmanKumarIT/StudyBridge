"""
StudyBridge Backend — Pydantic Schemas: Loan
"""

from pydantic import BaseModel, Field
from typing import Optional, List, Dict


class LoanEligibilityRequest(BaseModel):
    gpa: float = Field(..., ge=0, le=10)
    annual_family_income_inr: float
    loan_amount_inr: float
    work_experience_years: float = 0
    co_applicant: bool = False
    co_applicant_income_inr: Optional[float] = None
    university_tier: int = Field(1, ge=1, le=5)
    program: Optional[str] = None
    country: Optional[str] = None
    has_collateral: bool = False
    collateral_value_inr: Optional[float] = None


class LoanEligibilityResponse(BaseModel):
    eligibility_band: str  # high | medium | low
    eligibility_score: int  # 0-100
    estimated_loan_range_inr: Dict[str, float]  # {min, max}
    likely_interest_rate_range: Dict[str, float]  # {min, max}
    required_documents: List[str]
    improvement_tips: List[str]


class LoanOffer(BaseModel):
    partner_id: str
    partner_name: str
    logo_url: Optional[str] = None
    loan_amount_inr: float
    interest_rate: float
    processing_fee_percent: float
    tenure_months: int
    emi_inr: float
    approval_likelihood: str  # high | medium | low
    features: List[str] = []
    repayment_flexibility: str = "standard"


class LoanOffersResponse(BaseModel):
    offers: List[LoanOffer]
    readiness_score: int  # 0-100
    profile_completeness: int


class LoanApplicationRequest(BaseModel):
    partner_id: str
    loan_amount_inr: float
    university_name: str
    program: str
    applicant_details: Dict
    co_applicant_details: Optional[Dict] = None


class LoanApplicationResponse(BaseModel):
    application_id: str
    status: str
    partner_name: str
    message: str
