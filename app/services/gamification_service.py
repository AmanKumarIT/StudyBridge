"""
StudyBridge Backend — Service: Gamification
Streak tracking, XP, badges, and readiness scoring.
"""

from datetime import date, timedelta
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.models.gamification import UserStreak, UserBadge
from app.schemas.chat import GamificationStatus

BADGES = [
    {"id": "profile_complete", "name": "Profile Pioneer", "desc": "Completed your profile", "icon": "🎯"},
    {"id": "first_save", "name": "Dream Saver", "desc": "Saved first university", "icon": "⭐"},
    {"id": "roi_explorer", "name": "ROI Explorer", "desc": "Used ROI Calculator", "icon": "📊"},
    {"id": "predictor_user", "name": "Fortune Teller", "desc": "Used Admission Predictor", "icon": "🔮"},
    {"id": "streak_7", "name": "Week Warrior", "desc": "7-day login streak", "icon": "🔥"},
    {"id": "streak_30", "name": "Dedicated Scholar", "desc": "30-day login streak", "icon": "💎"},
    {"id": "chat_starter", "name": "Conversation Starter", "desc": "First AI mentor chat", "icon": "💬"},
    {"id": "loan_ready", "name": "Financially Savvy", "desc": "Checked loan eligibility", "icon": "💰"},
]

XP_ACTIONS = {
    "login": 10, "profile_update": 25, "university_save": 15,
    "roi_calc": 30, "admission_predict": 30, "chat_message": 5,
    "loan_check": 40, "timeline_generate": 20,
}


async def checkin(db: AsyncSession, user_id: str) -> dict:
    result = await db.execute(select(UserStreak).where(UserStreak.user_id == user_id))
    streak = result.scalar_one_or_none()
    if not streak:
        streak = UserStreak(user_id=user_id)
        db.add(streak)

    today = date.today()
    if streak.last_checkin_date == today:
        return {"streak": streak.current_streak, "xp_earned": 0}

    if streak.last_checkin_date == today - timedelta(days=1):
        streak.current_streak += 1
    elif streak.last_checkin_date and streak.last_checkin_date < today - timedelta(days=1):
        streak.current_streak = 1
    else:
        streak.current_streak = 1

    streak.longest_streak = max(streak.longest_streak, streak.current_streak)
    streak.last_checkin_date = today
    streak.total_xp += XP_ACTIONS["login"]
    streak.level = streak.total_xp // 100 + 1

    # Check streak badges
    if streak.current_streak >= 7:
        await _award_badge(db, user_id, "streak_7")
    if streak.current_streak >= 30:
        await _award_badge(db, user_id, "streak_30")

    await db.flush()
    return {"streak": streak.current_streak, "xp_earned": XP_ACTIONS["login"]}


async def add_xp(db: AsyncSession, user_id: str, action: str) -> int:
    xp = XP_ACTIONS.get(action, 10)
    result = await db.execute(select(UserStreak).where(UserStreak.user_id == user_id))
    streak = result.scalar_one_or_none()
    if streak:
        streak.total_xp += xp
        streak.level = streak.total_xp // 100 + 1
        await db.flush()
    return xp


async def _award_badge(db: AsyncSession, user_id: str, badge_id: str):
    existing = await db.execute(
        select(UserBadge).where(UserBadge.user_id == user_id, UserBadge.badge_id == badge_id)
    )
    if existing.scalar_one_or_none():
        return
    badge_info = next((b for b in BADGES if b["id"] == badge_id), None)
    if badge_info:
        db.add(UserBadge(
            user_id=user_id, badge_id=badge_id,
            badge_name=badge_info["name"], badge_description=badge_info["desc"],
            badge_icon=badge_info["icon"],
        ))


async def get_status(db: AsyncSession, user_id: str) -> GamificationStatus:
    result = await db.execute(select(UserStreak).where(UserStreak.user_id == user_id))
    streak = result.scalar_one_or_none()
    badges_result = await db.execute(select(UserBadge).where(UserBadge.user_id == user_id))
    badges = badges_result.scalars().all()

    return GamificationStatus(
        current_streak=streak.current_streak if streak else 0,
        longest_streak=streak.longest_streak if streak else 0,
        total_xp=streak.total_xp if streak else 0,
        level=streak.level if streak else 1,
        badges=[{"id": b.badge_id, "name": b.badge_name, "icon": b.badge_icon} for b in badges],
        readiness_score=min((streak.total_xp if streak else 0) // 5, 100),
        next_milestone="Complete your profile" if not badges else None,
    )
