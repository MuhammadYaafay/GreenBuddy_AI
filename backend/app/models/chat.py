from pydantic import BaseModel, Field
from .pyobjectid import PyObjectId
from typing import Literal

class ChatMessageDB(BaseModel):
    id: PyObjectId = Field(default_factory=PyObjectId, alias="_id")
    owner_id: str
    sender: Literal["user", "assistant"]
    message: str
    timestamp: str
