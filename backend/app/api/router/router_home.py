from fastapi import APIRouter

from app.schemas.home.schema import CompaniesResponse
from app.services.home.company_service import get_companies_list

router_home = APIRouter(prefix="/api/v0/home", tags=["home"])


# 企業100社の一覧取得
@router_home.get("/companies", response_model=CompaniesResponse)
def get_companies() -> CompaniesResponse:
    """
    企業100社の一覧を取得するエンドポイント
    """
    return CompaniesResponse(companies=get_companies_list())