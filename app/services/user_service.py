"""
StudyBridge Backend — Service: User Profile
Profile CRUD, onboarding, and journey stage management.
"""

from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from sqlalchemy.orm import selectinload

from app.models.user import User, UserProfile
from app.models.journey import JourneyStage
from app.schemas.user import UserProfileCreate, OnboardingRequest


async def get_user_with_profile(db: AsyncSession, user_id: str) -> User:
    """Get user with profile, journey, and gamification data."""
    result = await db.execute(
        select(User)
        .options(
            selectinload(User.profile),
            selectinload(User.journey),
            selectinload(User.streaks),
            selectinload(User.badges),
        )
        .where(User.id == user_id)
    )
    user = result.scalar_one_or_none()
    if not user:
        raise ValueError("User not found")
    return user


async def update_profile(db: AsyncSession, user_id: str, data: UserProfileCreate) -> UserProfile:
    """Update user profile."""
    result = await db.execute(
        select(UserProfile).where(UserProfile.user_id == user_id)
    )
    profile = result.scalar_one_or_none()

    if not profile:
        profile = UserProfile(user_id=user_id)
        db.add(profile)

    # Update all provided fields
    update_data = data.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(profile, field, value)

    # Calculate completion percentage
    profile.completion_percentage = _calculate_completion(profile)

    await db.flush()
    return profile


async def complete_onboarding(db: AsyncSession, user_id: str, data: OnboardingRequest) -> UserProfile:
    """Complete the 5-question onboarding flow."""
    result = await db.execute(
        select(UserProfile).where(UserProfile.user_id == user_id)
    )
    profile = result.scalar_one_or_none()

    if not profile:
        profile = UserProfile(user_id=user_id)
        db.add(profile)

    profile.current_degree = data.current_degree
    profile.current_year = data.current_year
    profile.target_countries = data.target_countries
    profile.target_programs = data.target_programs
    profile.budget_min = data.budget_min
    profile.budget_max = data.budget_max
    profile.timeline = data.timeline
    profile.completion_percentage = _calculate_completion(profile)

    # Update journey stage
    journey_result = await db.execute(
        select(JourneyStage).where(JourneyStage.user_id == user_id)
    )
    journey = journey_result.scalar_one_or_none()
    if journey and journey.stage == "discovery":
        journey.stage = "exploration"

    await db.flush()
    return profile


def _calculate_completion(profile: UserProfile) -> int:
    """Calculate profile completion percentage."""
    fields = [
        profile.current_degree, profile.current_year, profile.gpa,
        profile.field_of_study, profile.gre_score or profile.ielts_score or profile.toefl_score,
        profile.target_countries, profile.target_programs,
        profile.budget_min, profile.career_goals,
    ]
    filled = sum(1 for f in fields if f)
    return int((filled / len(fields)) * 100)


async def get_journey(db: AsyncSession, user_id: str) -> JourneyStage:
    """Get user's current journey stage."""
    result = await db.execute(
        select(JourneyStage).where(JourneyStage.user_id == user_id)
    )
    journey = result.scalar_one_or_none()
    if not journey:
        raise ValueError("Journey not found")
    return journey
