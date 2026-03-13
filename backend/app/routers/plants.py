from fastapi import APIRouter, Depends, HTTPException, status
from typing import List
from app.schemas.plant import PlantCreate, PlantUpdate, PlantResponse
from app.services.plants import get_plants, get_plant, create_plant, update_plant, delete_plant
from app.models.user import UserDB
from app.core.dependencies import get_current_user

router = APIRouter(prefix="/api/plants", tags=["plants"])

@router.get("", response_model=List[PlantResponse])
async def read_plants(current_user: UserDB = Depends(get_current_user)):
    plants = await get_plants(current_user.id)
    return [PlantResponse(**p.model_dump()) for p in plants]

@router.get("/{plant_id}", response_model=PlantResponse)
async def read_plant(plant_id: str, current_user: UserDB = Depends(get_current_user)):
    plant = await get_plant(plant_id, current_user.id)
    if not plant:
        raise HTTPException(status_code=404, detail="Plant not found")
    return PlantResponse(**plant.model_dump())

@router.post("", response_model=PlantResponse, status_code=status.HTTP_201_CREATED)
async def create_new_plant(plant: PlantCreate, current_user: UserDB = Depends(get_current_user)):
    new_plant = await create_plant(plant, current_user.id)
    return PlantResponse(**new_plant.model_dump())

@router.put("/{plant_id}", response_model=PlantResponse)
async def update_existing_plant(plant_id: str, updates: PlantUpdate, current_user: UserDB = Depends(get_current_user)):
    plant = await get_plant(plant_id, current_user.id)
    if not plant:
        raise HTTPException(status_code=404, detail="Plant not found")
    updated_plant = await update_plant(plant_id, updates, current_user.id)
    return PlantResponse(**updated_plant.model_dump())

@router.delete("/{plant_id}")
async def delete_existing_plant(plant_id: str, current_user: UserDB = Depends(get_current_user)):
    plant = await get_plant(plant_id, current_user.id)
    if not plant:
        raise HTTPException(status_code=404, detail="Plant not found")
    await delete_plant(plant_id, current_user.id)
    return {"detail": "deleted"}
