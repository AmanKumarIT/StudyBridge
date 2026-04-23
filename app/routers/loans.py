"""
StudyBridge Backend — Router: Loans
"""

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import get_db
from app.core.security import get_current_user_id
from app.schemas.loan import (
    LoanEligibilityRequest, LoanEligibilityResponse,
    LoanOffersResponse, LoanApplicationRequest, LoanApplicationResponse,
)
from app.services import loan_service
from app.models.loan import LoanApplication

router = APIRouter(prefix="/loans", tags=["Loans"])


@router.post("/eligibility", response_model=LoanEligibilityResponse)
async def check_eligibility(
    data: LoanEligibilityRequest, user_id: str = Depends(get_current_user_id),
):
    return loan_service.check_eligibility(data)


@router.post("/offers", response_model=LoanOffersResponse)
async def get_offers(
    data: LoanEligibilityRequest, user_id: str = Depends(get_current_user_id),
):
    eligibility = loan_service.check_eligibility(data)
    return loan_service.get_loan_offers(eligibility.eligibility_score, data.loan_amount_inr)


@router.post("/apply", response_model=LoanApplicationResponse)
async def apply_for_loan(
    data: LoanApplicationRequest,
    user_id: str = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db),
):
    loan_app = LoanApplication(
        user_id=user_id, amount=data.loan_amount_inr,
        partner_id=data.partner_id, partner_name=data.partner_id,
        university_name=data.university_name, program=data.program,
        applicant_details=data.applicant_details,
        co_applicant_details=data.co_applicant_details,
        status="submitted",
    )
    db.add(loan_app)
    await db.flush()
    return LoanApplicationResponse(
        application_id=loan_app.id, status="submitted",
        partner_name=data.partner_id,
        message="Your loan application has been submitted successfully!",
    )
