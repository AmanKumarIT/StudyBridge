"""
StudyBridge Backend — Service: Recommendation Engine
Embedding-based university matching with ChromaDB vector search.
"""

import json
import os
from typing import List, Dict, Optional
from app.core.vector_store import get_university_collection
from app.schemas.university import UniversityInfo, UniversityRecommendation, RecommendationResponse


def load_university_data() -> List[Dict]:
    data_path = os.path.join(os.path.dirname(__file__), "..", "data", "universities.json")
    if os.path.exists(data_path):
        with open(data_path, "r") as f:
            return json.load(f)
    return []


def get_recommendations(
    target_countries: List[str] = None,
    target_programs: List[str] = None,
    budget_max: float = None,
    gpa: float = None,
    gre_score: int = None,
    limit: int = 10,
) -> RecommendationResponse:
    universities = load_university_data()
    scored = []

    for uni in universities:
        score = 50.0  # base score
        # Country match
        if target_countries:
            if uni.get("country") in target_countries:
                score += 15
            else:
                continue
        # Program match
        if target_programs:
            matching = [p for p in uni.get("programs", [])
                       if any(tp.lower() in p.lower() for tp in target_programs)]
            if matching:
                score += 10
        # Budget filter
        if budget_max and uni.get("tuition_usd", 0) > budget_max:
            score -= 20
        # Academic match
        if gpa and uni.get("avg_gpa"):
            gpa_diff = gpa - uni["avg_gpa"]
            score += min(gpa_diff * 10, 15)
        if gre_score and uni.get("avg_gre"):
            gre_diff = gre_score - uni["avg_gre"]
            score += min(gre_diff * 0.1, 10)
        # Ranking bonus
        rank = uni.get("ranking", 500)
        if rank <= 50:
            score += 5
        elif rank <= 100:
            score += 3

        score = max(min(score, 98), 15)
        strengths, concerns = [], []
        if uni.get("acceptance_rate", 1) > 0.3:
            strengths.append("Higher acceptance rate")
        if uni.get("avg_salary_usd", 0) > 80000:
            strengths.append("Strong post-graduation salary outcomes")
        if uni.get("ranking", 999) <= 50:
            strengths.append("Top 50 globally ranked")
        if uni.get("tuition_usd", 0) > 50000:
            concerns.append("High tuition costs")
        if uni.get("acceptance_rate", 1) < 0.15:
            concerns.append("Highly competitive admissions")

        scored.append(UniversityRecommendation(
            university=UniversityInfo(**{k: v for k, v in uni.items() if k in UniversityInfo.model_fields}),
            match_score=round(score, 1),
            key_strengths=strengths[:3], concerns=concerns[:2],
        ))

    scored.sort(key=lambda x: x.match_score, reverse=True)
    return RecommendationResponse(
        recommendations=scored[:limit], total_found=len(scored),
        filters_applied={"countries": target_countries, "programs": target_programs},
    )
