from pydantic import BaseModel, Field
from .pyobjectid import PyObjectId
from typing import Literal

class AlertDB(BaseModel):
    id: PyObjectId = Field(default_factory=PyObjectId, alias="_id")
    owner_id: str
    type: Literal["water", "fertilize", "pest", "health"]
    title: str
    description: str
    plantName: str
    plantId: str
    priority: Literal["urgent", "high", "medium", "low"]
    timestamp: str
    isRead: bool
