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


@router_home.get("/companies/select", response_model=CompaniesResponse)
def get_companies() -> CompaniesResponse:
    companies = get_companies_list()
    response = CompaniesResponse(companies=companies)
    return response


@router_home.get("/companies/random", response_model=RandomCompaniesResponse)
def get_random_companies(count: int = RANDOM_COUNT_DEFAULT) -> RandomCompaniesResponse:
    try:
        companies_ids = get_random_companies_ids(count)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc

    response = RandomCompaniesResponse(companies_id=companies_ids)
    return response

@router_home.post(
    "/companies/performance",
    response_model=CompaniesPerformanceResponse,
)
def create_companies_performance(
    companies: list[int],
) -> CompaniesPerformanceResponse:
    try:
        company_performance_list = get_performance_and_stock_prices(companies)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc

    response = CompaniesPerformanceResponse(companies=company_performance_list)
    return response