from app.core.database import get_db
from app.models.plant import PlantDB
from app.schemas.plant import PlantCreate, PlantUpdate
from app.utils.mongo_helpers import get_object_id

async def get_plants(owner_id: str):
    db = get_db()
    cursor = db["plants"].find({"owner_id": owner_id})
    return [PlantDB(**doc) async for doc in cursor]

async def get_plant(plant_id: str, owner_id: str):
    db = get_db()
    doc = await db["plants"].find_one({"_id": get_object_id(plant_id), "owner_id": owner_id})
    return PlantDB(**doc) if doc else None

async def create_plant(plant: PlantCreate, owner_id: str):
    db = get_db()
    plant_db = PlantDB(**plant.model_dump(), owner_id=owner_id)
    new_plant = await db["plants"].insert_one(plant_db.model_dump())
    created_plant = await db["plants"].find_one({"_id": new_plant.inserted_id})
    return PlantDB(**created_plant)

async def update_plant(plant_id: str, updates: PlantUpdate, owner_id: str):
    db = get_db()
    update_data = {k: v for k, v in updates.model_dump().items() if v is not None}
    if not update_data:
        return await get_plant(plant_id, owner_id)

    await db["plants"].update_one(
        {"_id": get_object_id(plant_id), "owner_id": owner_id},
        {"$set": update_data}
    )
    return await get_plant(plant_id, owner_id)

async def delete_plant(plant_id: str, owner_id: str):
    db = get_db()
    await db["plants"].delete_one({"_id": get_object_id(plant_id), "owner_id": owner_id})
