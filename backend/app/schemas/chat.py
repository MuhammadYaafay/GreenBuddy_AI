from pydantic import BaseModel
from typing import Literal

class ChatMessageBase(BaseModel):
    sender: Literal["user", "assistant"]
    message: str
    timestamp: str

class ChatMessageResponse(ChatMessageBase):
    id: str

class ChatMessageCreate(BaseModel):
    message: str
