from pydantic import BaseModel, Field
from .pyobjectid import PyObjectId
from typing import Literal, List

class ScanDB(BaseModel):
    id: PyObjectId = Field(default_factory=PyObjectId, alias="_id")
    owner_id: str
    plantId: str
    plantName: str
    timestamp: str
    image: str
    diagnosis: str
    confidence: int
    severity: Literal["healthy", "mild", "moderate", "severe"]
    affectedAreas: str
    treatmentSteps: List[str]
    treatmentDuration: str
