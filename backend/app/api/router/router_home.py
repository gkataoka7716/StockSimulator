from fastapi import APIRouter, HTTPException

from app.schemas.home.schema import (
    CompaniesPerformanceResponse,
    CompaniesResponse,
    RandomCompaniesResponse,
)
from app.services.home.company_service import (
    get_companies_list,
    get_performance_and_stock_prices,
    get_random_companies_ids,
)

router_home = APIRouter(prefix="/api/v0/home", tags=["home"])

RANDOM_COUNT_DEFAULT = 10


# 企業100社の一覧取得
@router_home.get("/companies/select", response_model=CompaniesResponse)
def get_companies() -> CompaniesResponse:
    """
    企業100社の一覧を取得するエンドポイント
    """
    companies = get_companies_list()
    return CompaniesResponse(companies=companies)


# 企業一覧からランダムに企業IDを取得
@router_home.get("/companies/random", response_model=RandomCompaniesResponse)
def get_random_companies(count: int = RANDOM_COUNT_DEFAULT) -> RandomCompaniesResponse:
    """
    企業一覧から指定件数をランダムに取得するエンドポイント
    """
    try:
        companies_ids = get_random_companies_ids(count)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc

    return RandomCompaniesResponse(companies_id=companies_ids)

# 会社の業績と株価の作成するエンドポイント
@router_home.post(
    "/companies/performance",
    response_model=CompaniesPerformanceResponse,
)
def create_companies_performance(
    companies: list[int],
) -> CompaniesPerformanceResponse:
	"""
	選択した企業IDの業績と株価を作成するエンドポイント
	"""
	try:
		company_performance_list = get_performance_and_stock_prices(companies)
	except ValueError as exc:
		raise HTTPException(status_code=400, detail=str(exc)) from exc

	return CompaniesPerformanceResponse(companies=company_performance_list)