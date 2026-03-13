from bson import ObjectId
from app.core.database import get_db
from app.models.user import UserDB
from app.schemas.user import UserCreate
from app.core.security import get_password_hash

async def get_user_by_email(email: str):
    db = get_db()
    user = await db["users"].find_one({"email": email})
    if user:
        return UserDB(**user)
    return None

async def create_user(user: UserCreate):
    db = get_db()
    hashed_password = get_password_hash(user.password)
    user_dict = user.model_dump()
    del user_dict["password"]
    user_db = UserDB(**user_dict, hashed_password=hashed_password)
    new_user = await db["users"].insert_one(user_db.model_dump(by_alias=True, exclude_none=True))
    created_user = await db["users"].find_one({"_id": new_user.inserted_id})
    return UserDB(**created_user)
