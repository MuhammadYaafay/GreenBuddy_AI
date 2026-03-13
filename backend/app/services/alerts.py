from app.core.database import get_db
from app.models.alert import AlertDB
from app.utils.mongo_helpers import get_object_id

async def get_alerts(owner_id: str):
    db = get_db()
    cursor = db["alerts"].find({"owner_id": owner_id})
    return [AlertDB(**doc) async for doc in cursor]

async def mark_as_read(alert_id: str, owner_id: str):
    db = get_db()
    await db["alerts"].update_one(
        {"_id": get_object_id(alert_id), "owner_id": owner_id},
        {"$set": {"isRead": True}}
    )
    doc = await db["alerts"].find_one({"_id": get_object_id(alert_id), "owner_id": owner_id})
    return AlertDB(**doc) if doc else None

async def mark_all_as_read(owner_id: str):
    db = get_db()
    await db["alerts"].update_many(
        {"owner_id": owner_id},
        {"$set": {"isRead": True}}
    )

async def dismiss_alert(alert_id: str, owner_id: str):
    db = get_db()
    await db["alerts"].delete_one({"_id": get_object_id(alert_id), "owner_id": owner_id})
