from pydantic import BaseModel, EmailStr
from typing import Optional

class UserPreferences(BaseModel):
    notifications: bool = True
    darkMode: bool = True
    theme: str = "dark"

class UserBase(BaseModel):
    name: str
    email: EmailStr

class UserCreate(UserBase):
    password: str

class UserResponse(UserBase):
    preferences: UserPreferences

class UserLogin(BaseModel):
    email: str
    password: str

class AuthResponse(BaseModel):
    user: UserResponse
    token: str
