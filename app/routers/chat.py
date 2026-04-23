"""
StudyBridge Backend — Router: Chat (WebSocket + REST)
"""

from fastapi import APIRouter, Depends, WebSocket, WebSocketDisconnect
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import get_db, AsyncSessionLocal
from app.core.security import get_current_user_id, decode_token
from app.schemas.chat import ChatMessageRequest, ChatMessageResponse
from app.services import ai_chat_service

router = APIRouter(prefix="/chat", tags=["AI Chat"])


@router.post("/message", response_model=ChatMessageResponse)
async def send_message(
    data: ChatMessageRequest,
    user_id: str = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db),
):
    return await ai_chat_service.chat_message(db, user_id, data.message, data.session_id)


@router.websocket("/ws/{token}")
async def chat_websocket(websocket: WebSocket, token: str):
    """WebSocket endpoint for real-time chat streaming."""
    try:
        payload = decode_token(token)
        user_id = payload.get("sub")
    except Exception:
        await websocket.close(code=4001)
        return

    await websocket.accept()
    session_id = None

    try:
        while True:
            data = await websocket.receive_json()
            message = data.get("message", "")
            session_id = data.get("session_id", session_id)

            async with AsyncSessionLocal() as db:
                try:
                    result = await ai_chat_service.chat_message(db, user_id, message, session_id)
                    await db.commit()
                    session_id = result.session_id
                    await websocket.send_json({
                        "type": "response",
                        "content": result.response,
                        "session_id": result.session_id,
                        "tools_used": result.tools_used,
                        "suggestions": result.suggestions,
                    })
                except Exception as e:
                    await websocket.send_json({"type": "error", "content": str(e)})
    except WebSocketDisconnect:
        pass
