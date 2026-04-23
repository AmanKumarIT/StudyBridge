"""
StudyBridge Backend — FastAPI Main Application
"""

from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import get_settings
from app.core.database import init_db
from app.core.redis_client import init_redis, close_redis
from app.core.vector_store import init_chroma
from app.routers import auth, users, chat, recommendations, predictions, loans, tools

settings = get_settings()


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Startup and shutdown events."""
    # Startup
    print("🚀 Starting StudyBridge API...")
    await init_db()
    print("✅ Database initialized")
    try:
        await init_redis()
        print("✅ Redis connected")
    except Exception as e:
        print(f"⚠️ Redis not available: {e}")
    try:
        init_chroma()
        print("✅ ChromaDB initialized")
    except Exception as e:
        print(f"⚠️ ChromaDB not available: {e}")
    print("🌉 StudyBridge API ready!")
    yield
    # Shutdown
    await close_redis()
    print("👋 StudyBridge API shutdown")


app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    description="AI-powered student engagement platform for higher education",
    lifespan=lifespan,
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_URL, "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router)
app.include_router(users.router)
app.include_router(chat.router)
app.include_router(recommendations.router)
app.include_router(predictions.router)
app.include_router(loans.router)
app.include_router(tools.router)


@app.get("/")
async def root():
    return {
        "name": "StudyBridge API",
        "version": settings.APP_VERSION,
        "status": "running",
        "docs": "/docs",
    }


@app.get("/health")
async def health():
    return {"status": "healthy"}
