import uuid

from sqlalchemy.exc import IntegrityError

from app.core.database import SessionLocal, engine
from app.const.companies import COMPANIES
from app.models.models import Base, Company, Game, GameCompany


def _create_game_id() -> str:
    """
    8文字のゲームIDを生成する。
    """
    return uuid.uuid4().hex[:8].upper()


def _save_db(game_id: str, companies: list[int]) -> bool:
    """
    ゲームと選択した企業10社をDBに保存する。
    """
    if len(companies) != 10:
        raise ValueError("企業は10社選択してください")
    if len(set(companies)) != 10:
        raise ValueError("企業IDが重複しています")

    Base.metadata.create_all(bind=engine)

    with SessionLocal() as session:
        try:
            existing_company_ids = {
                company_id
                for (company_id,) in session.query(Company.id).filter(
                    Company.id.in_([int(company["id"]) for company in COMPANIES])
                ).all()
            }
            session.add_all(
                Company(
                    id=int(company["id"]),
                    name=str(company["name"]),
                    industry=str(company["industry"]),
                    subindustry=str(company["subindustry"]),
                )
                for company in COMPANIES
                if int(company["id"]) not in existing_company_ids
            )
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

            session.add_all(
                GameCompany(game_id=game_id, company_id=company_id)
                for company_id in companies
            )
            session.commit()
            return True
        except IntegrityError:
            session.rollback()
            raise ValueError("ゲームIDが重複しています")
        except Exception:
            session.rollback()
            raise


def save_companies_to_db(companies: list[int]) -> bool:
    """
    選択した企業ID10社を保存し、新しいゲームを作成する。
    """
    game_id = _create_game_id()
    return _save_db(game_id, companies)