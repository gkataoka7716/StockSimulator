from fastapi import APIRouter, HTTPException

from app.schemas.home.schema import CompaniesResponse
from app.services.confirmation.confirmation_service import save_companies_to_db

router_confirmation = APIRouter(prefix="/api/v0/confirmation", tags=["confirmation"])


# 選択した企業ID10社をDBに保存
@router_confirmation.post("/selected/companies", response_model=CompaniesResponse)
def save_selected_companies(companies: list[int]) -> CompaniesResponse:
    """
    選択した企業ID10社をDBに保存するエンドポイント
    """
    try:
        save_companies_to_db(companies)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    return CompaniesResponse(companies=[])