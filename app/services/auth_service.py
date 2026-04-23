"""
StudyBridge Backend — Service: Authentication
Handles user registration, login, Google OAuth, and token management.
"""

from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
import httpx

from app.models.user import User, UserProfile
from app.models.journey import JourneyStage
from app.models.gamification import UserStreak
from app.schemas.auth import RegisterRequest, LoginRequest, TokenResponse
from app.core.security import hash_password, verify_password, create_access_token, create_refresh_token, decode_token
from app.core.config import get_settings

settings = get_settings()


async def register_user(db: AsyncSession, data: RegisterRequest) -> TokenResponse:
    """Register a new user with email and password."""
    # Check if user exists
    result = await db.execute(select(User).where(User.email == data.email))
    if result.scalar_one_or_none():
        raise ValueError("Email already registered")

    # Create user
    user = User(
        email=data.email,
        name=data.name,
        phone=data.phone,
        hashed_password=hash_password(data.password),
        auth_provider="email",
    )
    db.add(user)
    await db.flush()

    # Create empty profile
    profile = UserProfile(user_id=user.id)
    db.add(profile)

    # Create journey stage
    journey = JourneyStage(user_id=user.id, stage="discovery")
    db.add(journey)

    # Create streak tracker
    streak = UserStreak(user_id=user.id)
    db.add(streak)

    await db.flush()

    # Generate tokens
    access_token = create_access_token({"sub": user.id})
    refresh_token = create_refresh_token({"sub": user.id})

    return TokenResponse(
        access_token=access_token,
        refresh_token=refresh_token,
        user_id=user.id,
        name=user.name,
        email=user.email,
    )


async def login_user(db: AsyncSession, data: LoginRequest) -> TokenResponse:
    """Authenticate user with email and password."""
    result = await db.execute(select(User).where(User.email == data.email))
    user = result.scalar_one_or_none()

    if not user or not user.hashed_password:
        raise ValueError("Invalid email or password")

    if not verify_password(data.password, user.hashed_password):
        raise ValueError("Invalid email or password")

    access_token = create_access_token({"sub": user.id})
    refresh_token = create_refresh_token({"sub": user.id})

    return TokenResponse(
        access_token=access_token,
        refresh_token=refresh_token,
        user_id=user.id,
        name=user.name,
        email=user.email,
    )


async def google_auth(db: AsyncSession, credential: str) -> TokenResponse:
    """Authenticate or register user via Google OAuth."""
    # Verify Google token
    async with httpx.AsyncClient() as client:
        resp = await client.get(
            f"https://oauth2.googleapis.com/tokeninfo?id_token={credential}"
        )
        if resp.status_code != 200:
            raise ValueError("Invalid Google token")
        google_data = resp.json()

    email = google_data.get("email")
    name = google_data.get("name", email.split("@")[0])
    google_id = google_data.get("sub")
    avatar = google_data.get("picture")

    # Check existing user
    result = await db.execute(select(User).where(User.email == email))
    user = result.scalar_one_or_none()

    if not user:
        # Register new Google user
        user = User(
            email=email,
            name=name,
            google_id=google_id,
            avatar_url=avatar,
            auth_provider="google",
        )
        db.add(user)
        await db.flush()

        # Create profile + journey + streak
        db.add(UserProfile(user_id=user.id))
        db.add(JourneyStage(user_id=user.id, stage="discovery"))
        db.add(UserStreak(user_id=user.id))
        await db.flush()
    else:
        # Update Google info if needed
        if not user.google_id:
            user.google_id = google_id
            user.avatar_url = avatar or user.avatar_url

    access_token = create_access_token({"sub": user.id})
    refresh_token = create_refresh_token({"sub": user.id})

    return TokenResponse(
        access_token=access_token,
        refresh_token=refresh_token,
        user_id=user.id,
        name=user.name,
        email=user.email,
    )


async def refresh_tokens(refresh_token_str: str) -> TokenResponse:
    """Generate new tokens from a refresh token."""
    payload = decode_token(refresh_token_str)
    if payload.get("type") != "refresh":
        raise ValueError("Invalid refresh token")

    user_id = payload.get("sub")
    access_token = create_access_token({"sub": user_id})
    new_refresh = create_refresh_token({"sub": user_id})

    return TokenResponse(
        access_token=access_token,
        refresh_token=new_refresh,
        user_id=user_id,
        name="",
        email="",
    )
