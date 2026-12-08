import asyncio

from fastapi.testclient import TestClient

import app.services.game_price_manager as game_price_manager_module
from app.main import app
from app.services.confirmation.confirmation_service import save_companies_to_db
from app.services.game_price_manager import GamePriceManager
from app.services.game_service import (
    end_game,
    get_game_price_history,
    update_game_stock_prices,
)

client = TestClient(app)


def test_health_check() -> None:
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_get_companies() -> None:
    response = client.get("/api/v0/home/companies/select")

    assert response.status_code == 200
    payload = response.json()
    assert len(payload["companies"]) == 100
    assert payload["companies"][0] == {
        "id": 1,
        "name": "アプリクス",
        "industry": "テクノロジー・半導体",
        "subindustry": "家電",
    }


def test_get_random_companies() -> None:
    response = client.get("/api/v0/home/companies/random?count=10")

    assert response.status_code == 200
    companies_ids = response.json()["companies_id"]
    assert len(companies_ids) == 10
    assert len(set(companies_ids)) == 10
    assert all(1 <= company_id <= 100 for company_id in companies_ids)


def test_get_random_companies_uses_default_count() -> None:
    response = client.get("/api/v0/home/companies/random")

    assert response.status_code == 200
    assert len(response.json()["companies_id"]) == 10


def test_get_random_companies_rejects_invalid_count() -> None:
    zero_response = client.get("/api/v0/home/companies/random?count=0")
    excessive_response = client.get("/api/v0/home/companies/random?count=101")

    assert zero_response.status_code == 400
    assert zero_response.json()["detail"] == "取得件数は1以上にしてください"
    assert excessive_response.status_code == 400
    assert excessive_response.json()["detail"] == "企業数を超える件数は取得できません"


def test_save_selected_companies() -> None:
    response = client.post(
        "/api/v0/confirmation/selected/companies",
        json=list(range(1, 11)),
    )

    assert response.status_code == 200
    game_id = response.json()["game_id"]
    assert len(game_id) == 8
    assert client.post(f"/api/v0/games/{game_id}/end").status_code == 204


def test_game_price_history_websocket_and_end() -> None:
    game_id, _ = save_companies_to_db(list(range(11, 21)))
    other_game_id, _ = save_companies_to_db(list(range(21, 31)))

    tick = update_game_stock_prices(game_id, elapsed_seconds=3)
    assert tick is not None
    assert tick["type"] == "tick"
    assert len(tick["stocks"]) == 10
    other_history = get_game_price_history(other_game_id)
    assert other_history is not None
    assert all(len(stock["history"]) == 1 for stock in other_history["stocks"])

    with client.websocket_connect(f"/api/v0/games/{game_id}/ws") as websocket:
        history = websocket.receive_json()
        assert history["type"] == "history"
        assert history["status"] == "running"
        assert len(history["stocks"]) == 10
        assert all(len(stock["history"]) == 2 for stock in history["stocks"])

        end_response = client.post(f"/api/v0/games/{game_id}/end")
        assert end_response.status_code == 204
        assert websocket.receive_json() == {"type": "ended"}

    assert update_game_stock_prices(game_id, elapsed_seconds=6) is None

    with client.websocket_connect(f"/api/v0/games/{game_id}/ws") as websocket:
        history = websocket.receive_json()
        assert history["status"] == "ended"
        assert all(len(stock["history"]) == 2 for stock in history["stocks"])
        assert websocket.receive_json() == {"type": "ended"}

    end_game(other_game_id)


def test_market_event_targets_selected_company() -> None:
    game_id, _ = save_companies_to_db([1, 2, 3, 31, 32, 51, 63, 75, 89, 90])
    event = GamePriceManager()._generate_market_event(game_id, elapsed_seconds=20)

    assert event["type"] == "market_event"
    assert event["target_type"] in {"company", "industry", "subindustry"}
    assert event["target"]
    assert event["duration_seconds"] == 30
    assert event["sentiment"] in {"positive", "negative"}

    tick = update_game_stock_prices(
        game_id,
        elapsed_seconds=21,
        market_event=event,
        active_events=[],
    )
    assert tick is not None
    assert len(tick["stocks"]) == 10
    end_game(game_id)


def test_game_price_manager_updates_until_game_duration(monkeypatch) -> None:
    game_id, _ = save_companies_to_db(list(range(31, 41)))
    elapsed = 0.0

    async def advance_time(seconds: float) -> None:
        nonlocal elapsed
        elapsed += seconds

    monkeypatch.setattr(
        game_price_manager_module.time,
        "monotonic",
        lambda: elapsed,
    )
    monkeypatch.setattr(game_price_manager_module.asyncio, "sleep", advance_time)
    monkeypatch.setattr(game_price_manager_module.random, "randint", lambda *_: 3)
    monkeypatch.setattr(game_price_manager_module, "GAME_DURATION_SECONDS", 9)

    manager = GamePriceManager()

    async def run_manager() -> None:
        task = asyncio.create_task(manager._run_game(game_id))
        manager._tasks[game_id] = task
        await task

    asyncio.run(run_manager())

    history = get_game_price_history(game_id)
    assert history is not None
    assert history["status"] == "ended"
    for stock in history["stocks"]:
        elapsed_seconds: list[int] = []
        for point in stock["history"]:
            elapsed_seconds.append(point["elapsed_seconds"])
        assert elapsed_seconds == [0, 3, 6]


def test_create_companies_performance() -> None:
    response = client.post(
        "/api/v0/home/companies/performance",
        json=list(range(1, 11)),
    )

    assert response.status_code == 200
    companies = response.json()["companies"]
    assert len(companies) == 10
    for company in companies:
        assert 1 <= company["company_id"] <= 100
        assert 1 <= company["performance"] <= 5
        assert 1000 <= company["stock_price"] <= 100000


def test_create_companies_performance_rejects_invalid_selection() -> None:
    response = client.post(
        "/api/v0/home/companies/performance",
        json=[1, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    )

    assert response.status_code == 400
    assert response.json()["detail"] == "企業IDが重複しています"


def test_create_all_companies_performance() -> None:
    response = client.post(
        "/api/v0/home/companies/performance",
        json=list(range(1, 101)),
    )

    assert response.status_code == 200
    companies = response.json()["companies"]
    assert len(companies) == 100
