import uuid
from datetime import datetime, timezone

from sqlalchemy.exc import IntegrityError

from app.const.companies import COMPANIES
from app.core.database import SessionLocal, engine
from app.models.models import (
    Base,
    Company,
    Game,
    GameCompany,
    GameStockPrice,
    StockPrice,
)
from app.services.home.company_service import get_performance_and_stock_prices


def _save_db(game_id: str, companies: list[int]) -> datetime:
    if len(companies) != 10:
        raise ValueError("企業は10社選択してください")
    if len(set(companies)) != 10:
        raise ValueError("企業IDが重複しています")

    get_performance_and_stock_prices(companies)
    Base.metadata.create_all(bind=engine)

    with SessionLocal() as session:
        try:
            company_ids: list[int] = []
            for company in COMPANIES:
                company_id = int(company["id"])
                company_ids.append(company_id)

            existing_company_ids: set[int] = set()
            company_rows = session.query(Company.id).filter(
                Company.id.in_(company_ids)
            ).all()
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

            company_rows = session.query(Company).filter(
                Company.id.in_(companies)
            ).all()
            if len(company_rows) != 10:
                raise ValueError("存在しない企業IDが含まれています")

            game = Game(
                id=game_id,
                name=f"Game-{game_id}",
                status="running",
                created_at=datetime.now(timezone.utc),
            )
            session.add(game)
            session.flush()

            prices_by_company_id = {
                row.company_id: row.price
                for row in session.query(StockPrice)
                .filter(StockPrice.company_id.in_(companies))
                .all()
            }
            if len(prices_by_company_id) != len(companies):
                raise ValueError("株価を初期化できませんでした")

            game_companies: list[GameCompany] = []
            initial_prices: list[GameStockPrice] = []
            for company_id in companies:
                game_companies.append(
                    GameCompany(game_id=game_id, company_id=company_id)
                )
                initial_prices.append(
                    GameStockPrice(
                        game_id=game_id,
                        company_id=company_id,
                        elapsed_seconds=0,
                        price=prices_by_company_id[company_id],
                    )
                )
            session.add_all(game_companies)
            session.add_all(initial_prices)
            started_at = game.created_at
            session.commit()
            return started_at
        except IntegrityError:
            session.rollback()
            raise ValueError("ゲームIDが重複しています")
        except Exception:
            session.rollback()
            raise


def save_companies_to_db(companies: list[int]) -> tuple[str, datetime]:
    for _ in range(3):
        game_id = uuid.uuid4().hex[:8].upper()
        try:
            started_at = _save_db(game_id, companies)
            return game_id, started_at
        except ValueError as exc:
            if str(exc) != "ゲームIDが重複しています":
                raise
    raise ValueError("ゲームを作成できませんでした")