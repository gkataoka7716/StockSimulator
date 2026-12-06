from fastapi import APIRouter

from app.api.router.router_home import router_home
from app.api.router.router_confirmation import router_confirmation

router = APIRouter()
router.include_router(router_home)
router.include_router(router_confirmation)


@router.get("/health", tags=["health"])
async def health_check() -> dict[str, str]:
    return {"status": "ok"}

