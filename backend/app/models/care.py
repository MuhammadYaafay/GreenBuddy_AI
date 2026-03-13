from pydantic import BaseModel, Field
from .pyobjectid import PyObjectId
from typing import Literal

class CareTaskDB(BaseModel):
    id: PyObjectId = Field(default_factory=PyObjectId, alias="_id")
    owner_id: str
    plantId: str
    plantName: str
    type: Literal["water", "fertilize", "prune", "repot", "mist"]
    description: str
    date: str
    isCompleted: bool
    priority: Literal["high", "medium", "low"]
