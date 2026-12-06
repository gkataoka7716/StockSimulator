import uuid

from sqlalchemy.exc import IntegrityError

from app.const.companies import COMPANIES
from app.core.database import SessionLocal, engine
from app.models.models import Base, Company, Game, GameCompany


def _create_game_id() -> str:
    game_id = uuid.uuid4().hex[:8].upper()
    return game_id


def _save_db(game_id: str, companies: list[int]) -> bool:
    if len(companies) != 10:
        raise ValueError("企業は10社選択してください")
    if len(set(companies)) != 10:
        raise ValueError("企業IDが重複しています")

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
                status="created",
            )
            session.add(game)
            session.flush()

            game_companies: list[GameCompany] = []
            for company_id in companies:
                game_company = GameCompany(
                    game_id=game_id,
                    company_id=company_id,
                )
                game_companies.append(game_company)
            session.add_all(game_companies)
            session.commit()
            is_saved = True
            return is_saved
        except IntegrityError:
            session.rollback()
            raise ValueError("ゲームIDが重複しています")
        except Exception:
            session.rollback()
            raise


def save_companies_to_db(companies: list[int]) -> bool:
    game_id = _create_game_id()
    is_saved = _save_db(game_id, companies)
    return is_saved