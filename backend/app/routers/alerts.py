from fastapi import APIRouter, Depends, HTTPException
from typing import List
from app.schemas.alert import AlertResponse
from app.services.alerts import get_alerts, mark_as_read, mark_all_as_read, dismiss_alert
from app.models.user import UserDB
from app.core.dependencies import get_current_user

router = APIRouter(prefix="/api/alerts", tags=["alerts"])

@router.get("", response_model=List[AlertResponse])
async def read_alerts(current_user: UserDB = Depends(get_current_user)):
    alerts = await get_alerts(current_user.id)
    return [AlertResponse(**a.model_dump()) for a in alerts]

@router.put("/read-all")
async def read_all_alerts(current_user: UserDB = Depends(get_current_user)):
    await mark_all_as_read(current_user.id)
    return {"detail": "all read"}

@router.put("/{alert_id}/read", response_model=AlertResponse)
async def read_alert(alert_id: str, current_user: UserDB = Depends(get_current_user)):
    alert = await mark_as_read(alert_id, current_user.id)
    if not alert:
        raise HTTPException(status_code=404, detail="Alert not found")
    return AlertResponse(**alert.model_dump())

@router.delete("/{alert_id}")
async def dismiss_existing_alert(alert_id: str, current_user: UserDB = Depends(get_current_user)):
    await dismiss_alert(alert_id, current_user.id)
    return {"detail": "dismissed"}
