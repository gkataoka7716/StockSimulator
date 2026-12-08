from fastapi import APIRouter, HTTPException

from app.schemas.home.schema import GameStartResponse
from app.services.confirmation.confirmation_service import save_companies_to_db
from app.services.game_price_manager import (
    GAME_DURATION_SECONDS,
    game_price_manager,
)

router_confirmation = APIRouter(prefix="/api/v0/confirmation", tags=["confirmation"])


@router_confirmation.post(
    "/selected/companies",
    response_model=GameStartResponse,
)
async def save_selected_companies(companies: list[int]) -> GameStartResponse:
    try:
        game_id, started_at = save_companies_to_db(companies)
        await game_price_manager.start_game(game_id)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc

    response = GameStartResponse(
        game_id=game_id,
        started_at=started_at,
        duration_seconds=GAME_DURATION_SECONDS,
    )
    return response