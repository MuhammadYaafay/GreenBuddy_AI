from pydantic import BaseModel
from typing import Literal, Optional

class CareTaskBase(BaseModel):
    plantId: str
    plantName: str
    type: Literal["water", "fertilize", "prune", "repot", "mist"]
    description: str
    date: str
    isCompleted: bool
    priority: Literal["high", "medium", "low"]

class CareTaskResponse(CareTaskBase):
    id: str

class CareTaskCompleteUpdate(BaseModel):
    isCompleted: bool
