"""
StudyBridge Backend — Pydantic Schemas: Chat & Timeline
"""

from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime


class ChatMessageRequest(BaseModel):
    message: str
    session_id: Optional[str] = None


class ChatMessageResponse(BaseModel):
    response: str
    session_id: str
    tools_used: List[str] = []
    suggestions: List[str] = []


class TimelineRequest(BaseModel):
    target_intake: str  # "Fall 2026", "Spring 2027"
    target_country: str
    current_stage: str = "researching"  # researching | preparing | applying
    has_gre: bool = False
    has_ielts_toefl: bool = False
    universities_shortlisted: int = 0


class TimelineMilestone(BaseModel):
    week: int
    title: str
    description: str
    category: str  # test_prep | documents | application | visa | financial
    deadline: Optional[str] = None
    is_completed: bool = False


class TimelineResponse(BaseModel):
    milestones: List[TimelineMilestone]
    total_weeks: int
    target_intake: str
    narrative_summary: str  # LLM-generated narrative


class GamificationStatus(BaseModel):
    current_streak: int
    longest_streak: int
    total_xp: int
    level: int
    badges: List[dict]
    readiness_score: int
    next_milestone: Optional[str] = None
