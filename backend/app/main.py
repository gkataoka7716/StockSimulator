from fastapi import FastAPI

from app.api.router import api_router


app = FastAPI(
    title="Stock Simulator API",
    description="Backend API for the Stock Simulator application",
    version="0.1.0",
)

app.include_router(api_router)