"""
StudyBridge Backend — Service: Nudge Engine
Generates and dispatches personalized re-engagement nudges.
"""

from typing import List, Optional
from datetime import datetime, timezone


# Nudge templates by type
NUDGE_TEMPLATES = {
    "deadline_alert": [
        "⏰ {university} application closes in {days} days! Don't miss out.",
        "🔥 Only {days} days left for {university} — is your application ready?",
    ],
    "content_nudge": [
        "📚 New guide: How to write a winning SOP for {university}",
        "🎓 Students like you got into {university} — see their profile breakdown",
    ],
    "progress_nudge": [
        "💪 You're {pct}% done with your profile — complete it for better matches!",
        "📊 Your Application Readiness Score went up! Check your dashboard.",
    ],
    "social_proof": [
        "🤝 {count} students from your college applied to {university} last year",
        "🌟 {university} is trending — {count} students shortlisted it this week",
    ],
    "loan_readiness": [
        "🏦 Your profile qualifies for a ₹{amount}L education loan — check offers!",
        "💰 Great news! Your loan readiness score is {score}/100. See personalized offers.",
    ],
    "re_engagement": [
        "👋 We miss you! Your study abroad plan is waiting — pick up where you left off.",
        "🚀 New university recommendations based on your profile — check them out!",
    ],
}


def generate_nudge(
    nudge_type: str,
    user_name: str = "Student",
    **kwargs,
) -> Optional[dict]:
    """Generate a personalized nudge message."""
    templates = NUDGE_TEMPLATES.get(nudge_type, NUDGE_TEMPLATES["re_engagement"])
    import random
    template = random.choice(templates)

    try:
        message = template.format(**kwargs)
    except KeyError:
        message = template  # Use as-is if formatting fails

    return {
        "type": nudge_type,
        "message": message,
        "user_name": user_name,
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "channel": "in_app",
    }


def get_nudges_for_user(
    user_stage: str,
    days_inactive: int = 0,
    profile_completion: int = 0,
    wishlist_count: int = 0,
) -> List[dict]:
    """Generate contextual nudges based on user state."""
    nudges = []

    # Inactive users get re-engagement nudge
    if days_inactive >= 3:
        nudges.append(generate_nudge("re_engagement"))

    # Incomplete profile
    if profile_completion < 80:
        nudges.append(generate_nudge("progress_nudge", pct=profile_completion))

    # Users with wishlist items get deadline alerts
    if wishlist_count >= 1 and user_stage in ["exploration", "engagement"]:
        nudges.append(generate_nudge("deadline_alert", university="Your shortlisted university", days=30))

    # Users deep in engagement get loan nudge
    if user_stage in ["engagement", "nurture"] and wishlist_count >= 2:
        nudges.append(generate_nudge("loan_readiness", amount="30", score=78))

    # Content nudge for explorers
    if user_stage in ["discovery", "exploration"]:
        nudges.append(generate_nudge("content_nudge", university="top universities"))

    return nudges[:3]  # Max 3 nudges at a time


# Email templates for SendGrid integration
EMAIL_TEMPLATES = {
    "welcome": {
        "subject": "Welcome to StudyBridge! 🌉 Your journey starts here",
        "body": "Hi {name},\n\nWelcome to StudyBridge! We're excited to help you find your dream university.\n\nHere's what you can do:\n• Get AI-powered university recommendations\n• Calculate your ROI\n• Predict admission chances\n• Find education loans\n\nStart exploring → {frontend_url}/dashboard\n\nBest,\nTeam StudyBridge",
    },
    "deadline_reminder": {
        "subject": "⏰ Application deadline approaching for {university}",
        "body": "Hi {name},\n\n{university} application deadline is in {days} days ({date}).\n\nMake sure your application is ready:\n✅ SOP finalized\n✅ LORs collected\n✅ Test scores submitted\n\nCheck your timeline → {frontend_url}/tools/timeline\n\nBest,\nTeam StudyBridge",
    },
    "loan_ready": {
        "subject": "💰 You're eligible for education loans — see your offers!",
        "body": "Hi {name},\n\nBased on your profile, you qualify for education loans up to ₹{amount}.\n\nWe've matched you with {count} lenders offering competitive rates.\n\nView your offers → {frontend_url}/loans\n\nBest,\nTeam StudyBridge",
    },
}
