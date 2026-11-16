"""DubaiEstate AI 360 - Dashboard Summary & KPI Tests (Day 6).

Validates calculation of Total Transactions, Cumulative AED Value,
Median AED Value, Distinct Areas count, and distribution breakdowns.
"""

import pytest
from fastapi.testclient import TestClient
from app.main import app


@pytest.fixture(scope="module")
def client():
    with TestClient(app) as test_client:
        yield test_client


def test_summary_kpis(client):
    """Verify that /api/summary returns accurate aggregate KPIs."""
    response = client.get("/api/summary")
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True

    # Validate essential KPIs per Day 6 specification
    assert data["total_transactions"] > 100000
    assert data["total_value_aed"] > 0
    assert data["median_value_aed"] > 0
    assert data["average_value_aed"] > 0
    assert data["distinct_areas"] > 200
    assert data["distinct_property_types"] >= 3

    # Validate collections
    assert isinstance(data["monthly_activity"], list)
    assert len(data["monthly_activity"]) > 0

    assert isinstance(data["property_type_breakdown"], list)
    assert len(data["property_type_breakdown"]) >= 3

    assert isinstance(data["top_areas"], list)
    assert len(data["top_areas"]) == 10
    top_area = data["top_areas"][0]
    assert "area" in top_area
    assert "count" in top_area
    assert "total_value_aed" in top_area
    assert "median_value_aed" in top_area


def test_metadata_endpoint(client):
    """Verify that /api/metadata returns distinct area and property type lists."""
    response = client.get("/api/metadata")
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert len(data["areas"]) > 200
    assert "Dubai Marina" in data["areas"] or any("marina" in a.lower() for a in data["areas"])
    assert len(data["property_types"]) >= 3
