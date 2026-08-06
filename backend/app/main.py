from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.router import api_router
from app.core.config import settings
from app.core.handlers import register_exception_handlers
from app.db.init_db import init_db


@asynccontextmanager
async def lifespan(app: FastAPI):
    print("Starting RetailIQ AI Backend...")

    init_db()

    print("Database initialized.")

    yield

    print("Stopping RetailIQ AI Backend...")


app = FastAPI(
    title="RetailIQ AI API",
    version="1.0.0",
    lifespan=lifespan,
    swagger_ui_parameters={
        "persistAuthorization": True,
    },
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "https://*.vercel.app",
    ],
    allow_origin_regex=r"https://.*\.vercel\.app",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

register_exception_handlers(app)

app.include_router(
    api_router,
    prefix=settings.api_v1_prefix,
)


@app.get("/health", tags=["Health"])
async def health():
    return {
        "status": "healthy",
        "environment": settings.app_env,
        "version": settings.app_version,
    }