from pydantic import BaseModel
from typing import Literal

class AlertBase(BaseModel):
    type: Literal["water", "fertilize", "pest", "health"]
    title: str
    description: str
    plantName: str
    plantId: str
    priority: Literal["urgent", "high", "medium", "low"]
    timestamp: str
    isRead: bool

class AlertResponse(AlertBase):
    id: str
