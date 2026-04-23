"""
StudyBridge Backend — Service: Loan Eligibility & Offers
"""

from typing import List
from app.schemas.loan import (
    LoanEligibilityRequest, LoanEligibilityResponse,
    LoanOffer, LoanOffersResponse,
)

LOAN_PARTNERS = [
    {"id": "hdfc_credila", "name": "HDFC Credila", "base_rate": 9.5, "max_amount": 5000000, "fee": 1.0,
     "features": ["No collateral up to ₹20L", "Moratorium period", "Tax benefits"]},
    {"id": "sbi_global", "name": "SBI Global Ed-Vantage", "base_rate": 8.85, "max_amount": 15000000, "fee": 0.5,
     "features": ["Lowest interest rate", "Government backed", "Up to ₹1.5Cr"]},
    {"id": "prodigy_finance", "name": "Prodigy Finance", "base_rate": 10.5, "max_amount": 8000000, "fee": 0,
     "features": ["No cosigner needed", "Community-funded", "For top MBA/MS"]},
    {"id": "incred", "name": "InCred Education Loan", "base_rate": 11.0, "max_amount": 4000000, "fee": 2.0,
     "features": ["Quick approval", "Minimal docs", "100% online"]},
    {"id": "auxilo", "name": "Auxilo Finserve", "base_rate": 10.0, "max_amount": 7500000, "fee": 1.5,
     "features": ["Flexible repayment", "No hidden charges", "Pre-approved offers"]},
]


def check_eligibility(data: LoanEligibilityRequest) -> LoanEligibilityResponse:
    score = 0
    score += min(data.gpa / 10 * 25, 25)
    income = data.annual_family_income_inr
    if data.co_applicant and data.co_applicant_income_inr:
        income += data.co_applicant_income_inr
    if income >= 1000000:
        score += 25
    elif income >= 500000:
        score += 15
    else:
        score += 8
    ratio = data.loan_amount_inr / max(income, 1)
    if ratio < 3:
        score += 20
    elif ratio < 5:
        score += 12
    else:
        score += 5
    score += min(data.work_experience_years * 3, 15)
    if data.has_collateral:
        score += 10
    if data.university_tier <= 2:
        score += 5

    score = min(int(score), 100)
    band = "high" if score >= 70 else "medium" if score >= 40 else "low"
    max_loan = income * (6 if band == "high" else 4 if band == "medium" else 2)

    docs = ["PAN Card", "Aadhaar Card", "Income Proof", "Admission Letter",
            "Academic Transcripts", "Bank Statements (6 months)"]
    if data.co_applicant:
        docs.append("Co-applicant Income Proof")
    if data.has_collateral:
        docs.append("Collateral Documents")

    tips = []
    if not data.co_applicant:
        tips.append("Adding a co-applicant can increase eligibility by 20-30%")
    if not data.has_collateral:
        tips.append("Providing collateral unlocks higher loan amounts and lower rates")
    if data.gpa < 7:
        tips.append("Strong academics (GPA 7+) improve approval chances")

    return LoanEligibilityResponse(
        eligibility_band=band, eligibility_score=score,
        estimated_loan_range_inr={"min": max_loan * 0.5, "max": max_loan},
        likely_interest_rate_range={"min": 8.5, "max": 12.0},
        required_documents=docs, improvement_tips=tips,
    )


def get_loan_offers(eligibility_score: int, loan_amount: float) -> LoanOffersResponse:
    offers = []
    for p in LOAN_PARTNERS:
        if loan_amount > p["max_amount"]:
            continue
        rate_adj = -0.5 if eligibility_score >= 70 else 0.5 if eligibility_score < 40 else 0
        rate = p["base_rate"] + rate_adj
        tenure = 120
        mr = rate / 100 / 12
        emi = loan_amount * mr * (1 + mr) ** tenure / ((1 + mr) ** tenure - 1)
        likelihood = "high" if eligibility_score >= 70 else "medium" if eligibility_score >= 40 else "low"
        offers.append(LoanOffer(
            partner_id=p["id"], partner_name=p["name"],
            loan_amount_inr=loan_amount, interest_rate=round(rate, 2),
            processing_fee_percent=p["fee"], tenure_months=tenure,
            emi_inr=round(emi), approval_likelihood=likelihood,
            features=p["features"],
        ))
    offers.sort(key=lambda x: x.interest_rate)
    return LoanOffersResponse(
        offers=offers, readiness_score=eligibility_score, profile_completeness=75,
    )
