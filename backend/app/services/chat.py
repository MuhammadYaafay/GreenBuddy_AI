from app.core.database import get_db
from app.models.chat import ChatMessageDB
from app.schemas.chat import ChatMessageCreate
from app.services.ai import simulate_chat_response
from app.utils.mongo_helpers import get_object_id
from datetime import datetime

async def get_messages(owner_id: str):
    db = get_db()
    cursor = db["chat_messages"].find({"owner_id": owner_id}).sort("timestamp", 1)
    return [ChatMessageDB(**doc) async for doc in cursor]

async def add_message(msg: ChatMessageCreate, owner_id: str):
    db = get_db()
    # Save user message
    user_msg_db = ChatMessageDB(
        owner_id=owner_id,
        sender="user",
        message=msg.message,
        timestamp=datetime.utcnow().isoformat() + "Z"
    )
    await db["chat_messages"].insert_one(user_msg_db.model_dump())

    # Get AI response and save assistant message
    ai_response = await simulate_chat_response(msg.message)
    ai_msg_db = ChatMessageDB(
        owner_id=owner_id,
        sender="assistant",
        message=ai_response,
        timestamp=datetime.utcnow().isoformat() + "Z"
    )
    new_msg = await db["chat_messages"].insert_one(ai_msg_db.model_dump())

    created_msg = await db["chat_messages"].find_one({"_id": new_msg.inserted_id})
    return ChatMessageDB(**created_msg)

async def clear_messages(owner_id: str):
    db = get_db()
    await db["chat_messages"].delete_many({"owner_id": owner_id})
