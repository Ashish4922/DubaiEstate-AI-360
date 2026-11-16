"""DubaiEstate AI 360 - Transactions API & Filtering Tests (Day 3 & Day 4).

Validates deterministic pagination, multi-field filtering, input validation,
error codes, and synthetic fixture isolation without modifying raw CSV files.
"""

import pytest
import pandas as pd
from fastapi.testclient import TestClient

from app.main import app
from app.utils.data_loader import data_loader


@pytest.fixture(scope="module")
def client():
    with TestClient(app) as test_client:
        yield test_client


def test_transactions_default_pagination(client):
    """Verify default pagination parameters (page=1, page_size=20)."""
    response = client.get("/api/transactions")
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert data["page"] == 1
    assert data["page_size"] == 20
    assert data["total"] > 0
    assert data["total_pages"] > 0
    assert len(data["items"]) == 20

    first_item = data["items"][0]
    assert "transaction_number" in first_item
    assert "instance_date" in first_item
    assert "area_en" in first_item
    assert "prop_type_en" in first_item
    assert "trans_value" in first_item


def test_transactions_custom_pagination(client):
    """Verify custom page and page_size values."""
    response = client.get("/api/transactions?page=2&page_size=5")
    assert response.status_code == 200
    data = response.json()
    assert data["page"] == 2
    assert data["page_size"] == 5
    assert len(data["items"]) == 5


def test_transactions_area_filter(client):
    """Verify filtering by community name."""
    response = client.get("/api/transactions?area=Dubai%20Marina")
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert data["total"] > 0
    for item in data["items"]:
        assert "dubai marina" in item["area_en"].lower()


def test_transactions_property_type_filter(client):
    """Verify filtering by property classification."""
    response = client.get("/api/transactions?property_type=Unit")
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert data["total"] > 0
    for item in data["items"]:
        # Matches either PROP_TYPE_EN or PROP_SB_TYPE_EN
        matches = (item.get("prop_type_en") or "").lower() == "unit" or (item.get("prop_sb_type_en") or "").lower() == "unit"
        assert matches


def test_transactions_date_range_filter(client):
    """Verify filtering by start_date and end_date."""
    response = client.get("/api/transactions?start_date=2026-01-01&end_date=2026-01-31")
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert data["total"] > 0
    for item in data["items"]:
        item_date = item["instance_date"][:10]
        assert "2026-01-01" <= item_date <= "2026-01-31"


def test_transactions_combined_filters(client):
    """Verify multi-criteria combined filtering."""
    response = client.get(
        "/api/transactions?area=Business%20Bay&property_type=Unit&start_date=2026-01-01&end_date=2026-06-30"
    )
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    if data["items"]:
        for item in data["items"]:
            assert "business bay" in (item["area_en"] or "").lower()
            assert (item["prop_type_en"] or "").lower() == "unit"
            assert "2026-01-01" <= item["instance_date"][:10] <= "2026-06-30"


def test_transactions_invalid_date_format(client):
    """Verify rejection of malformed date format (returns HTTP 400)."""
    response = client.get("/api/transactions?start_date=invalid-date")
    assert response.status_code == 400
    assert "Expected format is YYYY-MM-DD" in response.json()["detail"]


def test_transactions_invalid_date_range(client):
    """Verify rejection when start_date is after end_date (returns HTTP 400)."""
    response = client.get("/api/transactions?start_date=2026-12-31&end_date=2026-01-01")
    assert response.status_code == 400
    assert "start_date cannot be chronologically after end_date" in response.json()["detail"]


def test_transactions_invalid_pagination_bounds(client):
    """Verify validation error on page <= 0 or page_size > 100."""
    res_page_zero = client.get("/api/transactions?page=0")
    assert res_page_zero.status_code == 422

    res_large_size = client.get("/api/transactions?page_size=500")
    assert res_large_size.status_code == 422


def test_transactions_nonexistent_filter_returns_empty(client):
    """Verify that querying a non-existent area returns empty list with 200 OK."""
    response = client.get("/api/transactions?area=NonExistentCommunityName999")
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert data["total"] == 0
    assert data["total_pages"] == 0
    assert len(data["items"]) == 0


def test_transactions_synthetic_fixture_isolation(client):
    """Verify behavior on an isolated synthetic test fixture without touching raw files."""
    synthetic_data = pd.DataFrame([
        {
            "TRANSACTION_NUMBER": "SYNTH-001",
            "INSTANCE_DATE": "2026-05-10 10:00:00",
            "AREA_EN": "Synthetic Marina",
            "PROP_TYPE_EN": "Unit",
            "PROP_SB_TYPE_EN": "Flat",
            "TRANS_VALUE": 500000.0,
            "PROCEDURE_AREA": 80.0,
            "ACTUAL_AREA": 80.0,
        },
        {
            "TRANSACTION_NUMBER": "SYNTH-002",
            "INSTANCE_DATE": "2026-05-15 14:30:00",
            "AREA_EN": "Synthetic Downtown",
            "PROP_TYPE_EN": "Building",
            "PROP_SB_TYPE_EN": "Commercial",
            "TRANS_VALUE": 15000000.0,
            "PROCEDURE_AREA": 1200.0,
            "ACTUAL_AREA": 1200.0,
        },
    ])

    original_df = data_loader.get_dataframe()
    try:
        data_loader.set_dataframe(synthetic_data)
        response = client.get("/api/transactions?area=Synthetic%20Marina")
        assert response.status_code == 200
        data = response.json()
        assert data["total"] == 1
        assert data["items"][0]["transaction_number"] == "SYNTH-001"
        assert data["items"][0]["trans_value"] == 500000.0
    finally:
        data_loader.set_dataframe(original_df)
