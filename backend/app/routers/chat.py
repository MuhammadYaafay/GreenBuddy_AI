from fastapi import APIRouter, Depends
from typing import List
from app.schemas.chat import ChatMessageResponse, ChatMessageCreate
from app.services.chat import get_messages, add_message, clear_messages
from app.models.user import UserDB
from app.core.dependencies import get_current_user

router = APIRouter(prefix="/api/chat", tags=["chat"])

@router.get("", response_model=List[ChatMessageResponse])
async def read_messages(current_user: UserDB = Depends(get_current_user)):
    messages = await get_messages(current_user.id)
    return [ChatMessageResponse(**m.model_dump()) for m in messages]

@router.post("", response_model=ChatMessageResponse)
async def create_message(msg: ChatMessageCreate, current_user: UserDB = Depends(get_current_user)):
    ai_msg = await add_message(msg, current_user.id)
    return ChatMessageResponse(**ai_msg.model_dump())

@router.delete("")
async def clear_all_messages(current_user: UserDB = Depends(get_current_user)):
    await clear_messages(current_user.id)
    return {"detail": "cleared"}
