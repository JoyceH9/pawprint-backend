import logging
import os
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.config import settings
from app.routers import auth, daily_logs, medical, pets, reminders, upload, products

# 配置日志
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
)


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Ensure upload directory exists on startup
    os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
    yield


app = FastAPI(
    title="PawPrint API",
    description="Backend API for PawPrint - Pet Management Application",
    version="1.0.0",
    lifespan=lifespan,
)

# CORS - allow all origins
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount static files for uploads
os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
app.mount("/uploads", StaticFiles(directory=settings.UPLOAD_DIR), name="uploads")

# Include routers
app.include_router(auth.router, prefix="/auth", tags=["Authentication"])
app.include_router(pets.router, prefix="/pets", tags=["Pets"])
app.include_router(medical.router, prefix="/pets", tags=["Medical Records"])
app.include_router(daily_logs.router, prefix="/pets", tags=["Daily Logs"])
app.include_router(reminders.router, prefix="/pets", tags=["Reminders"])
app.include_router(upload.router, prefix="/upload", tags=["Upload"])
app.include_router(products.router, prefix="/products", tags=["Products"])


@app.get("/", tags=["Health"])
async def root():
    return {"message": "PawPrint API is running", "version": "1.0.0"}


@app.get("/health", tags=["Health"])
async def health_check():
    return {"status": "healthy"}
