from pydantic import BaseModel, Field, EmailStr
from .pyobjectid import PyObjectId
from typing import Optional

class UserPreferencesDB(BaseModel):
    notifications: bool = True
    darkMode: bool = True
    theme: str = "dark"

class UserDB(BaseModel):
    id: PyObjectId = Field(default_factory=PyObjectId, alias="_id")
    name: str
    email: EmailStr
    hashed_password: str
    preferences: UserPreferencesDB = Field(default_factory=UserPreferencesDB)
