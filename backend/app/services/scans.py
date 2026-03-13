from app.core.database import get_db
from app.models.scan import ScanDB
from app.schemas.scan import ScanCreate
from app.utils.mongo_helpers import get_object_id
from datetime import datetime
import random
from app.services.ai import simulate_diagnosis

async def get_scans(owner_id: str, plant_id: str = None):
    db = get_db()
    query = {"owner_id": owner_id}
    if plant_id:
        query["plantId"] = plant_id
    cursor = db["scans"].find(query).sort("timestamp", -1)
    return [ScanDB(**doc) async for doc in cursor]

async def create_scan(scan: ScanCreate, owner_id: str):
    db = get_db()
    plant = await db["plants"].find_one({"_id": get_object_id(scan.plantId), "owner_id": owner_id})
    plant_name = plant["name"] if plant else "Unknown Plant"

    diagnosis = await simulate_diagnosis("plant description")

    # Mock some data for the scan
    scan_db = ScanDB(
        owner_id=owner_id,
        plantId=scan.plantId,
        plantName=plant_name,
        timestamp=datetime.utcnow().isoformat() + "Z",
        image=scan.image,
        diagnosis=diagnosis,
        confidence=random.randint(80, 99),
        severity=random.choice(["healthy", "mild", "moderate", "severe"]),
        affectedAreas="Detected areas of concern based on image analysis.",
        treatmentSteps=["Follow consistent watering schedule", "Ensure proper lighting", "Monitor for changes"],
        treatmentDuration="1-2 weeks"
    )

    new_scan = await db["scans"].insert_one(scan_db.model_dump(by_alias=True))
    created_scan = await db["scans"].find_one({"_id": new_scan.inserted_id})
    return ScanDB(**created_scan)
