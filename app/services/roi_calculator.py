"""
StudyBridge Backend — Service: ROI Calculator
"""

from app.schemas.prediction import ROIRequest, ROIResponse

SALARY_DATA = {
    "US": {"Computer Science": 110000, "Data Science": 105000, "Engineering": 95000,
           "Business/MBA": 120000, "Finance": 100000, "default": 75000},
    "UK": {"Computer Science": 65000, "Engineering": 58000, "Business/MBA": 75000, "default": 50000},
    "Canada": {"Computer Science": 80000, "Engineering": 72000, "Business/MBA": 85000, "default": 60000},
    "Australia": {"Computer Science": 70000, "Engineering": 65000, "default": 55000},
    "Germany": {"Computer Science": 60000, "Engineering": 55000, "default": 48000},
}
GROWTH_RATE = 0.08
USD_TO_INR = 83.5


def calculate_roi(data: ROIRequest) -> ROIResponse:
    total_cost = data.tuition_total_usd + data.living_cost_yearly_usd * data.program_duration_years
    net_cost = total_cost - data.scholarship_usd
    country_sal = SALARY_DATA.get(data.country, SALARY_DATA["US"])
    base_salary = country_sal.get(data.program, country_sal.get("default", 60000))
    trajectory = [round(base_salary * (1 + GROWTH_RATE) ** y) for y in range(5)]
    cumulative, breakeven = 0, 5.0
    for yr in range(1, 16):
        cumulative += base_salary * (1 + GROWTH_RATE) ** (yr - 1)
        if cumulative >= net_cost:
            breakeven = yr
            break
    roi_pct = ((sum(trajectory) - net_cost) / net_cost) * 100 if net_cost > 0 else 0
    emi, emi_ratio = None, None
    if data.loan_amount_usd:
        mr = (data.interest_rate / 100) / 12
        tm = data.loan_tenure_years * 12
        if mr > 0:
            emi = round(data.loan_amount_usd * mr * (1 + mr) ** tm / ((1 + mr) ** tm - 1), 2)
            emi_ratio = round(emi / (base_salary / 12), 2)
    return ROIResponse(
        total_cost_usd=round(total_cost), net_cost_usd=round(net_cost),
        expected_salary_year1_usd=base_salary, salary_5year_trajectory=trajectory,
        breakeven_year=round(breakeven, 1), roi_percentage=round(roi_pct, 1),
        emi_monthly_usd=emi, emi_affordability_ratio=emi_ratio,
        currency_inr_equivalent={"total_cost_inr": round(total_cost * USD_TO_INR),
                                  "net_cost_inr": round(net_cost * USD_TO_INR),
                                  "salary_year1_inr": round(base_salary * USD_TO_INR)},
    )
