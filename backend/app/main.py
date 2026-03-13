from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from app.core.config import settings
from app.core.database import db

from app.routers import auth, plants, care, alerts, scans, chat

app = FastAPI(
    title="GreenBuddy Backend API",
    description="Backend API for the GreenBuddy mobile application",
    version="1.0.0"
)

# CORS configuration for Expo
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup_db_client():
    db.client = AsyncIOMotorClient(settings.MONGODB_URL)
    db.db = db.client[settings.DATABASE_NAME]

@app.on_event("shutdown")
async def shutdown_db_client():
    db.client.close()

# Include Routers
app.include_router(auth.router)
app.include_router(plants.router)
app.include_router(care.router)
app.include_router(alerts.router)
app.include_router(scans.router)
app.include_router(chat.router)

@app.get("/")
async def root():
    return {"message": "Welcome to GreenBuddy Backend API"}
