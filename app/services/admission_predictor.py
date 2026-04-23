"""
StudyBridge Backend — Service: Admission Probability Predictor
XGBoost-based admission probability with SHAP explanations.
"""

import numpy as np
from typing import List, Dict, Tuple

from app.schemas.prediction import AdmissionPredictionRequest, AdmissionPredictionResponse


# Feature weights for the rule-based predictor (used before ML model is trained)
FEATURE_WEIGHTS = {
    "gpa_normalized": 0.25,
    "gre_normalized": 0.20,
    "english_normalized": 0.10,
    "work_exp_normalized": 0.15,
    "research_normalized": 0.10,
    "extracurricular_normalized": 0.05,
    "university_tier_factor": 0.15,
}

# University tier acceptance rates
TIER_ACCEPTANCE = {
    1: 0.10,  # Top 20 (MIT, Stanford, etc.)
    2: 0.25,  # Top 50
    3: 0.45,  # Top 100
    4: 0.65,  # Top 200
    5: 0.80,  # Others
}


def predict_admission(data: AdmissionPredictionRequest) -> AdmissionPredictionResponse:
    """Predict admission probability using a rule-based scoring model."""

    # Normalize features to 0-1 scale
    gpa_norm = min(data.gpa / data.gpa_scale, 1.0)
    gre_norm = (data.gre_score - 260) / 80 if data.gre_score else 0.5
    english_norm = _normalize_english(data.ielts_score, data.toefl_score)
    work_exp_norm = min(data.work_experience_years / 5, 1.0)
    research_norm = min(data.research_papers / 5, 1.0)
    extra_norm = data.extracurricular_score / 10

    # Weighted score
    raw_score = (
        gpa_norm * FEATURE_WEIGHTS["gpa_normalized"]
        + gre_norm * FEATURE_WEIGHTS["gre_normalized"]
        + english_norm * FEATURE_WEIGHTS["english_normalized"]
        + work_exp_norm * FEATURE_WEIGHTS["work_exp_normalized"]
        + research_norm * FEATURE_WEIGHTS["research_normalized"]
        + extra_norm * FEATURE_WEIGHTS["extracurricular_normalized"]
    )

    # Apply university tier factor
    tier = data.university_tier
    tier_rate = TIER_ACCEPTANCE.get(tier, 0.5)
    probability = raw_score * 100 * (0.5 + tier_rate * 0.5)
    probability = min(max(probability, 5), 95)

    # Confidence based on data completeness
    confidence, conf_band = _calculate_confidence(data, probability)

    # Generate SHAP-like insights
    insights = _generate_insights(data, gpa_norm, gre_norm, english_norm, work_exp_norm, research_norm, extra_norm)

    # Recommendations
    recommendations = _generate_recommendations(data, gpa_norm, gre_norm, english_norm, work_exp_norm)

    return AdmissionPredictionResponse(
        probability=round(probability, 1),
        confidence=confidence,
        confidence_band=conf_band,
        insights=insights,
        recommendations=recommendations,
        similar_universities=[],
    )


def _normalize_english(ielts: float = None, toefl: int = None) -> float:
    if ielts:
        return min(ielts / 9.0, 1.0)
    if toefl:
        return min(toefl / 120.0, 1.0)
    return 0.5


def _calculate_confidence(data, probability) -> Tuple[str, List[float]]:
    filled = sum(1 for v in [data.gre_score, data.ielts_score or data.toefl_score, data.work_experience_years] if v)
    if filled >= 2:
        return "high", [max(probability - 8, 0), min(probability + 8, 100)]
    elif filled == 1:
        return "medium", [max(probability - 15, 0), min(probability + 15, 100)]
    else:
        return "low", [max(probability - 25, 0), min(probability + 25, 100)]


def _generate_insights(data, gpa_n, gre_n, eng_n, work_n, research_n, extra_n) -> List[str]:
    insights = []
    scores = {
        "GPA": (gpa_n, 0.7), "GRE Score": (gre_n, 0.6),
        "English Proficiency": (eng_n, 0.7), "Work Experience": (work_n, 0.4),
        "Research": (research_n, 0.3), "Extracurriculars": (extra_n, 0.5),
    }
    for name, (score, threshold) in scores.items():
        if score < threshold:
            impact = "significantly" if score < threshold * 0.5 else "moderately"
            insights.append(f"Your {name} is {impact} below the competitive threshold")
        elif score > 0.8:
            insights.append(f"Your {name} is a strong point in your application")
    return insights[:5]


def _generate_recommendations(data, gpa_n, gre_n, eng_n, work_n) -> List[str]:
    recs = []
    if gre_n < 0.6 and data.gre_score:
        target = int(260 + 80 * 0.75)
        recs.append(f"Consider retaking GRE — aim for {target}+ to strengthen your application")
    if eng_n < 0.7:
        recs.append("Improve English proficiency scores — IELTS 7.0+ or TOEFL 100+ is competitive")
    if work_n < 0.2:
        recs.append("Gain relevant internship or work experience to boost your profile")
    if gpa_n < 0.7:
        recs.append("Focus on strong SOP and LORs to compensate for GPA")
    if not recs:
        recs.append("Your profile is competitive — focus on crafting an exceptional SOP")
    return recs[:4]
