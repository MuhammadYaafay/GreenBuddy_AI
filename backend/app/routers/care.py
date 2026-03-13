from fastapi import APIRouter, Depends, HTTPException
from typing import List
from app.schemas.care import CareTaskResponse, CareTaskCompleteUpdate
from app.services.care import get_care_tasks, toggle_task_completion
from app.models.user import UserDB
from app.core.dependencies import get_current_user

router = APIRouter(prefix="/api/care", tags=["care"])

@router.get("", response_model=List[CareTaskResponse])
async def read_care_tasks(current_user: UserDB = Depends(get_current_user)):
    tasks = await get_care_tasks(current_user.id)
    return [CareTaskResponse(**t.model_dump()) for t in tasks]

@router.put("/{task_id}/complete", response_model=CareTaskResponse)
async def toggle_completion(task_id: str, update: CareTaskCompleteUpdate, current_user: UserDB = Depends(get_current_user)):
    task = await toggle_task_completion(task_id, update.isCompleted, current_user.id)
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    return CareTaskResponse(**task.model_dump())
