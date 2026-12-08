from fastapi import APIRouter

from app.api.router.router_confirmation import router_confirmation
from app.api.router.router_game import router_game
from app.api.router.router_home import router_home

router = APIRouter()
router.include_router(router_home)
router.include_router(router_confirmation)
router.include_router(router_game)


@router.get("/health", tags=["health"])
async def health_check() -> dict[str, str]:
    response = {"status": "ok"}
    return response

