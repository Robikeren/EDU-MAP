
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.routers import (
    overview,
    regions,
    schools,
    analysis,
    geographic,
)


app = FastAPI(
    title=settings.app_name,
    version=settings.app_version,
    description=settings.app_description,
    debug=settings.debug,
    docs_url="/docs",
    redoc_url="/redoc",
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(
    overview.router,
    prefix=settings.api_prefix,
)

app.include_router(
    regions.router,
    prefix=settings.api_prefix,
)

app.include_router(
    schools.router,
    prefix=settings.api_prefix,
)

app.include_router(
    analysis.router,
    prefix=settings.api_prefix,
)

app.include_router(
    geographic.router,
    prefix=settings.api_prefix,
)


@app.get("/", tags=["Root"])
def root():
    return {
        "success": True,
        "message": "Welcome to EDU-MAP API",
        "version": settings.app_version,
        "documentation": "/docs",
    }


@app.get("/health", tags=["Health"])
def health_check():
    return {
        "success": True,
        "message": "EDU-MAP API is running",
        "status": "healthy",
    }
