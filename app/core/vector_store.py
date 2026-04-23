"""
StudyBridge Backend — Vector Store (ChromaDB)
Manages university embeddings for semantic search and recommendations.
"""

import chromadb
from chromadb.config import Settings as ChromaSettings
from app.core.config import get_settings

settings = get_settings()

chroma_client: chromadb.ClientAPI = None
university_collection = None


def init_chroma():
    """Initialize ChromaDB with HTTP client."""
    global chroma_client, university_collection
    
    chroma_client = chromadb.CloudClient(
        tenant=settings.CHROMA_TENANT,
        database=settings.CHROMA_DATABASE,
        api_key=settings.CHROMA_API_KEY,
    )
    university_collection = chroma_client.get_or_create_collection(
        name="universities",
        metadata={"hnsw:space": "cosine"},
    )
    return chroma_client


def get_university_collection():
    """Get the university embeddings collection."""
    global university_collection
    if university_collection is None:
        init_chroma()
    return university_collection


def get_chroma_client():
    """Get the ChromaDB client instance."""
    global chroma_client
    if chroma_client is None:
        init_chroma()
    return chroma_client
