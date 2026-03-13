from app.core.database import get_db
from app.models.care import CareTaskDB
from app.utils.mongo_helpers import get_object_id

async def get_care_tasks(owner_id: str):
    db = get_db()
    cursor = db["care_tasks"].find({"owner_id": owner_id})
    return [CareTaskDB(**doc) async for doc in cursor]

async def toggle_task_completion(task_id: str, is_completed: bool, owner_id: str):
    db = get_db()
    await db["care_tasks"].update_one(
        {"_id": get_object_id(task_id), "owner_id": owner_id},
        {"$set": {"isCompleted": is_completed}}
    )
    doc = await db["care_tasks"].find_one({"_id": get_object_id(task_id), "owner_id": owner_id})
    return CareTaskDB(**doc) if doc else None
