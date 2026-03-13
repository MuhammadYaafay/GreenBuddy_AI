from pydantic import BaseModel
from typing import Optional, Literal

class PlantBase(BaseModel):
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

class PlantCreate(PlantBase):
    pass

class PlantUpdate(BaseModel):
    name: Optional[str] = None
    type: Optional[Literal["Succulent", "Fern", "Flowering", "Vegetable", "Herb", "Tree"]] = None
    location: Optional[Literal["Indoor", "Outdoor"]] = None
    healthScore: Optional[int] = None
    image: Optional[str] = None
    lastWatered: Optional[str] = None
    nextWaterDate: Optional[str] = None
    sunlight: Optional[str] = None
    wateringFrequency: Optional[str] = None
    fertilizeFrequency: Optional[str] = None
    notes: Optional[str] = None
    addedDate: Optional[str] = None

class PlantResponse(PlantBase):
    id: str
