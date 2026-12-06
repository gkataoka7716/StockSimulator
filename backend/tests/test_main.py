from fastapi.testclient import TestClient

from app.main import app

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
