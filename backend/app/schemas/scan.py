from pydantic import BaseModel
from typing import Literal, List, Optional

class ScanBase(BaseModel):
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

class ScanResponse(ScanBase):
    id: str

class ScanCreate(BaseModel):
    image: str
    plantId: str
