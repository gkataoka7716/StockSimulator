import random
from datetime import datetime, timezone

from app.core.database import SessionLocal
from app.models.models import Company, Game, GameCompany, GameStockPrice


def get_game_price_history(game_id: str) -> dict[str, object] | None:
    with SessionLocal() as session:
        game = session.query(Game).filter(Game.id == game_id).first()
        if game is None:
            return None

        rows = (
            session.query(GameStockPrice)
            .filter(GameStockPrice.game_id == game_id)
            .order_by(GameStockPrice.elapsed_seconds, GameStockPrice.id)
            .all()
        )
        history_by_company: dict[int, list[dict[str, int]]] = {}
        for row in rows:
            history_by_company.setdefault(row.company_id, []).append(
                {
                    "elapsed_seconds": row.elapsed_seconds,
                    "price": row.price,
                }
            )

    stocks: list[dict[str, object]] = []
    for company_id, history in history_by_company.items():
        stocks.append({"company_id": company_id, "history": history})
    response = {"type": "history", "status": game.status, "stocks": stocks}
    return response


def update_game_stock_prices(
    game_id: str,
    elapsed_seconds: int,
    market_event: dict[str, object] | None = None,
    active_events: list[dict[str, object]] | None = None,
) -> dict[str, object] | None:
    with SessionLocal() as session:
        game = session.query(Game).filter(Game.id == game_id).first()
        if game is None or game.status != "running":
            return None

        company_ids = [
            row.company_id
            for row in session.query(GameCompany.company_id)
            .filter(GameCompany.game_id == game_id)
            .all()
        ]
        latest_prices: dict[int, int] = {}
        rows = (
            session.query(GameStockPrice)
            .filter(GameStockPrice.game_id == game_id)
            .order_by(
                GameStockPrice.elapsed_seconds.desc(),
                GameStockPrice.id.desc(),
            )
            .all()
        )
        for row in rows:
            if row.company_id not in latest_prices:
                latest_prices[row.company_id] = row.price

        if not company_ids or any(
            company_id not in latest_prices for company_id in company_ids
        ):
            raise ValueError(f"Game {game_id} has incomplete stock price history")

        updated_stocks: list[dict[str, int]] = []
        recorded_at = datetime.now(timezone.utc)
        companies_by_id = {
            company.id: company
            for company in session.query(Company)
            .filter(Company.id.in_(company_ids))
            .all()
        }

        for company_id in company_ids:
            previous_price = latest_prices[company_id]
            price_change = random.uniform(-0.03, 0.03)
            company = companies_by_id.get(company_id)

            if company is not None:
                events = []
                if market_event is not None:
                    events.append(market_event)
                if active_events:
                    events.extend(active_events)

                for event in events:
                    target_type = event["target_type"]
                    target = str(event["target"])
                    is_target = (
                        target_type == "company"
                        and company.name == target
                    ) or (
                        target_type == "industry"
                        and company.industry == target
                    ) or (
                        target_type == "subindustry"
                        and company.subindustry == target
                    )
                    if not is_target:
                        continue

                    impact = float(event["impact"])
                    if event is market_event:
                        price_change += impact
                    else:
                        price_change += impact * 0.20

            price = max(1, round(previous_price * (1 + price_change)))
            session.add(
                GameStockPrice(
                    game_id=game_id,
                    company_id=company_id,
                    elapsed_seconds=elapsed_seconds,
                    price=price,
                    recorded_at=recorded_at,
                )
            )
            updated_stocks.append({"company_id": company_id, "price": price})

        session.commit()

    response = {
        "type": "tick",
        "elapsed_seconds": elapsed_seconds,
        "stocks": updated_stocks,
    }
    return response


def end_game(game_id: str) -> bool:
    with SessionLocal() as session:
        game = session.query(Game).filter(Game.id == game_id).first()
        if game is None:
            raise ValueError(f"Game {game_id} does not exist")
        if game.status == "ended":
            return False

        game.status = "ended"
        session.commit()
        return True
