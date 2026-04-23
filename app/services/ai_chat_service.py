"""
StudyBridge Backend — Service: AI Chat (LangChain)
LLM-powered conversational mentor with tool use.
"""

from typing import Optional
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.models.chat import ChatSession
from app.models.user import User, UserProfile
from app.schemas.chat import ChatMessageResponse
from app.core.config import get_settings
from datetime import datetime, timezone

settings = get_settings()


async def chat_message(
    db: AsyncSession, user_id: str, message: str, session_id: Optional[str] = None,
) -> ChatMessageResponse:
    """Process a chat message using LLM with user context."""
    # Get or create session
    if session_id:
        result = await db.execute(
            select(ChatSession).where(ChatSession.id == session_id, ChatSession.user_id == user_id)
        )
        session = result.scalar_one_or_none()
    else:
        session = None

    if not session:
        session = ChatSession(user_id=user_id, title=message[:50])
        db.add(session)
        await db.flush()

    # Get user profile for context
    profile_result = await db.execute(
        select(UserProfile).where(UserProfile.user_id == user_id)
    )
    profile = profile_result.scalar_one_or_none()

    # Build context
    profile_context = ""
    if profile:
        profile_context = (
            f"Student Profile: GPA {profile.gpa}/{profile.gpa_scale}, "
            f"Field: {profile.field_of_study}, "
            f"GRE: {profile.gre_score}, IELTS: {profile.ielts_score}, "
            f"Work Exp: {profile.work_experience_years}yrs, "
            f"Target Countries: {profile.target_countries}, "
            f"Programs: {profile.target_programs}, "
            f"Budget: ${profile.budget_min}-${profile.budget_max}"
        )

    # Try LLM call, fallback to rule-based response
    try:
        response_text = await _call_llm(message, profile_context, session.messages or [])
        tools_used = []
    except Exception:
        response_text, tools_used = _rule_based_response(message, profile)

    # Update session messages
    messages = session.messages or []
    messages.append({"role": "user", "content": message, "timestamp": datetime.now(timezone.utc).isoformat()})
    messages.append({"role": "assistant", "content": response_text, "timestamp": datetime.now(timezone.utc).isoformat()})
    session.messages = messages
    await db.flush()

    return ChatMessageResponse(
        response=response_text, session_id=session.id,
        tools_used=tools_used,
        suggestions=_get_suggestions(message),
    )


async def _call_llm(message: str, profile_context: str, history: list) -> str:
    """Call NVIDIA LLM."""
    if not settings.NVIDIA_API_KEY:
        raise ValueError("No API key configured")

    from langchain_nvidia_ai_endpoints import ChatNVIDIA
    from langchain.schema import HumanMessage, SystemMessage, AIMessage

    llm = ChatNVIDIA(
        model="qwen/qwen3.5-122b-a10b", nvidia_api_key=settings.NVIDIA_API_KEY, temperature=0.7, max_tokens=1000,
    )

    system_prompt = (
        "You are StudyBridge AI Mentor — an expert counselor for Indian students pursuing "
        "higher education abroad. You provide personalized guidance on university selection, "
        "admission strategies, test preparation, visa processes, and education financing. "
        "Be encouraging, specific, and actionable. Use the student's profile to personalize advice.\n\n"
        f"Student Context: {profile_context}"
    )

    msgs = [SystemMessage(content=system_prompt)]
    for h in history[-6:]:  # Last 3 exchanges
        if h["role"] == "user":
            msgs.append(HumanMessage(content=h["content"]))
        else:
            msgs.append(AIMessage(content=h["content"]))
    msgs.append(HumanMessage(content=message))

    response = await llm.ainvoke(msgs)
    return response.content


def _rule_based_response(message: str, profile) -> tuple:
    """Fallback response when LLM is unavailable."""
    msg_lower = message.lower()
    if any(w in msg_lower for w in ["university", "recommend", "suggest", "best"]):
        return ("Based on your profile, I'd recommend exploring universities that match your academic "
                "background and budget. Use our **University Explorer** tool for AI-powered recommendations "
                "tailored to your GPA, test scores, and preferences. Would you like me to help you "
                "narrow down your choices?", ["recommendation_engine"])
    elif any(w in msg_lower for w in ["loan", "finance", "money", "cost", "emi"]):
        return ("Great question about financing! Education loans in India typically range from 8.5-12% "
                "interest rate. I recommend checking your eligibility using our **Loan Eligibility Tool** "
                "to see personalized offers from top lenders. Shall I guide you through the process?",
                ["loan_service"])
    elif any(w in msg_lower for w in ["chance", "admit", "probability", "get in"]):
        return ("To estimate your admission chances, try our **Admission Predictor** tool. It analyzes "
                "your GPA, test scores, work experience, and extracurriculars against historical admission "
                "data. The tool also provides insights on how to improve your chances. Want to try it?",
                ["admission_predictor"])
    elif any(w in msg_lower for w in ["roi", "return", "salary", "worth"]):
        return ("Calculating ROI is crucial for making informed decisions! Our **ROI Calculator** projects "
                "your expected salary, break-even point, and EMI affordability. It helps you compare the "
                "financial outcomes of different programs. Ready to run a calculation?",
                ["roi_calculator"])
    else:
        return ("I'm your AI study abroad mentor! I can help you with:\n\n"
                "🎓 **University Recommendations** — Find your best-fit universities\n"
                "📊 **Admission Predictions** — Check your acceptance probability\n"
                "💰 **ROI Calculator** — Compare financial outcomes\n"
                "🏦 **Loan Guidance** — Explore education financing\n"
                "📅 **Timeline Planning** — Create your application roadmap\n\n"
                "What would you like to explore?", [])


def _get_suggestions(message: str) -> list:
    msg_lower = message.lower()
    if any(w in msg_lower for w in ["hello", "hi", "start", "help"]):
        return ["Recommend universities for me", "Check my admission chances", "Calculate ROI"]
    if any(w in msg_lower for w in ["university", "recommend"]):
        return ["Compare top 3 picks", "Check loan eligibility", "Create application timeline"]
    return ["Tell me more", "What should I do next?"]
