from pydantic import BaseModel, Field
from .pyobjectid import PyObjectId
from typing import Literal

class PlantDB(BaseModel):
    id: PyObjectId = Field(default_factory=PyObjectId, alias="_id")
    owner_id: str
    name: str
    type: Literal["Succulent", "Fern", "Flowering", "Vegetable", "Herb", "Tree"]
    location: Literal["Indoor", "Outdoor"]
    healthScore: int
    image: str
    lastWatered: str
    nextWaterDate: str
    sunlight: str
    wateringFrequency: str
    fertilizeFrequency: str
    notes: str
    addedDate: str
