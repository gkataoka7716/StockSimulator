import random

from sqlalchemy.orm import Session

from app.const.companies import COMPANIES
from app.core.database import SessionLocal, engine
from app.models.models import (
    Base,
    Company,
    CompanyPerformance,
    StockPrice,
)
from app.schemas.home.schema import CompanyPerformanceResponse

PERFORMANCE_WEIGHTS = (10.0, 40.0, 35.0, 14.99, 0.01)
MIN_STOCK_PRICE = 1000
MAX_STOCK_PRICE = 100000


def get_companies_list() -> list[dict[str, int | str]]:
    companies = COMPANIES
    return companies


def get_random_companies_ids(count: int = 10) -> list[int]:
    if count <= 0:
        raise ValueError("取得件数は1以上にしてください")
    if count > len(COMPANIES):
        raise ValueError("企業数を超える件数は取得できません")

    random_companies = random.sample(COMPANIES, count)
    company_ids: list[int] = []
    for company in random_companies:
        company_id = int(company["id"])
        company_ids.append(company_id)
    return company_ids


def create_performance_and_stock_prices(companies: list[int]) -> None:
    _validate_company_ids(companies)
    Base.metadata.create_all(bind=engine)

    with SessionLocal() as session:
        try:
            _seed_companies(session)
            _create_performance(companies, session)
            _create_stock_prices(companies, session)
            session.commit()
        except Exception:
            session.rollback()
            raise


def get_performance_and_stock_prices(
    companies: list[int],
) -> list[CompanyPerformanceResponse]:
    _validate_company_ids(companies)
    create_performance_and_stock_prices(companies)

    with SessionLocal() as session:
        performance_rows = (
            session.query(CompanyPerformance)
            .filter(CompanyPerformance.company_id.in_(companies))
            .all()
        )
        stock_price_rows = (
            session.query(StockPrice)
            .filter(StockPrice.company_id.in_(companies))
            .all()
        )

    performance_by_company_id: dict[int, int] = {}
    for row in performance_rows:
        performance_by_company_id[row.company_id] = row.performance

    stock_price_by_company_id: dict[int, int] = {}
    for row in stock_price_rows:
        stock_price_by_company_id[row.company_id] = row.price

    responses: list[CompanyPerformanceResponse] = []
    for company_id in companies:
        response = CompanyPerformanceResponse(
            company_id=company_id,
            performance=performance_by_company_id[company_id],
            stock_price=stock_price_by_company_id[company_id],
        )
        responses.append(response)
    return responses


def _validate_company_ids(companies: list[int]) -> None:
    if len(companies) == 0:
        raise ValueError("企業を1社以上選択してください")
    if len(companies) > len(COMPANIES):
        raise ValueError("企業数を超える件数は取得できません")
    if len(set(companies)) != len(companies):
        raise ValueError("企業IDが重複しています")

    valid_company_ids: set[int] = set()
    for company in COMPANIES:
        company_id = int(company["id"])
        valid_company_ids.add(company_id)

    for company_id in companies:
        if company_id not in valid_company_ids:
            raise ValueError("存在しない企業IDが含まれています")


def _seed_companies(session: Session) -> None:
    existing_company_ids: set[int] = set()
    company_ids: list[int] = []
    for company in COMPANIES:
        company_id = int(company["id"])
        company_ids.append(company_id)

    company_rows = (
        session.query(Company.id)
        .filter(Company.id.in_(company_ids))
        .all()
    )
    for company_row in company_rows:
        existing_company_ids.add(company_row.id)

    companies_to_add: list[Company] = []
    for company in COMPANIES:
        company_id = int(company["id"])
        if company_id not in existing_company_ids:
            company_model = Company(
                id=company_id,
                name=str(company["name"]),
                industry=str(company["industry"]),
                subindustry=str(company["subindustry"]),
            )
            companies_to_add.append(company_model)

    session.add_all(companies_to_add)
    session.flush()


def _create_performance(companies: list[int], session: Session) -> None:
    for company_id in companies:
        performance_row = (
            session.query(CompanyPerformance)
            .filter(CompanyPerformance.company_id == company_id)
            .first()
        )
        if performance_row is None:
            performance_values = random.choices(
                (1, 2, 3, 4, 5),
                weights=PERFORMANCE_WEIGHTS,
                k=1,
            )
            performance = performance_values[0]
            performance_model = CompanyPerformance(
                company_id=company_id,
                performance=performance,
            )
            session.add(performance_model)


def _create_stock_prices(companies: list[int], session: Session) -> None:
    for company_id in companies:
        stock_price_row = (
            session.query(StockPrice)
            .filter(StockPrice.company_id == company_id)
            .first()
        )
        if stock_price_row is None:
            stock_price = random.randint(MIN_STOCK_PRICE, MAX_STOCK_PRICE)
            stock_price_model = StockPrice(
                company_id=company_id,
                price=stock_price,
            )
            session.add(stock_price_model)
