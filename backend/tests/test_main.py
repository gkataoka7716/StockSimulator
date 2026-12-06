from fastapi.testclient import TestClient

from app.main import app


client = TestClient(app)


def test_health_check() -> None:
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_get_companies() -> None:
    response = client.get("/api/v0/home/companies")

    assert response.status_code == 200
    payload = response.json()
    assert len(payload["companies"]) == 100
    assert payload["companies"][0] == {
        "id": 1,
        "name": "アプリクス",
        "industry": "information_technology",
        "subindustry": "consumer_electronics",
    }
