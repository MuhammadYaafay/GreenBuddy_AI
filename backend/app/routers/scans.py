from fastapi import APIRouter, Depends, HTTPException, status
from typing import List, Optional
from app.schemas.scan import ScanResponse, ScanCreate
from app.services.scans import get_scans, create_scan
from app.models.user import UserDB
from app.core.dependencies import get_current_user

router = APIRouter(prefix="/api/scans", tags=["scans"])

@router.get("", response_model=List[ScanResponse])
async def read_scans(plantId: Optional[str] = None, current_user: UserDB = Depends(get_current_user)):
    scans = await get_scans(current_user.id, plant_id=plantId)
    return [ScanResponse(**s.model_dump()) for s in scans]

@router.post("", response_model=ScanResponse, status_code=status.HTTP_201_CREATED)
async def create_new_scan(scan: ScanCreate, current_user: UserDB = Depends(get_current_user)):
    new_scan = await create_scan(scan, current_user.id)
    return ScanResponse(**new_scan.model_dump())
