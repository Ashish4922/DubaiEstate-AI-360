"""DubaiEstate AI 360 - Transactions API Endpoint (Day 3 & Day 4).

Provides paginated and filtered queries on approved Dubai real estate transactions.
"""

from typing import Optional
from fastapi import APIRouter, Query, HTTPException, status
from app.schemas.transaction import (
    TransactionListResponse,
    TransactionSummaryResponse,
    TransactionMetadataResponse,
)
from app.services.transaction_service import transaction_service

router = APIRouter()


@router.get(
    "/",
    response_model=TransactionListResponse,
    status_code=status.HTTP_200_OK,
    summary="List Transactions",
    description="Query real estate transactions with deterministic pagination and multi-field filtering.",
)
@router.get(
    "",
    response_model=TransactionListResponse,
    status_code=status.HTTP_200_OK,
    include_in_schema=False,
)
async def get_transactions(
    page: int = Query(1, ge=1, description="Page number (1-based index)"),
    page_size: int = Query(20, ge=1, le=100, description="Items per page (max 100)"),
    area: Optional[str] = Query(None, description="Filter by area / community name"),
    property_type: Optional[str] = Query(None, description="Filter by property classification or subtype"),
    start_date: Optional[str] = Query(None, description="Start date filter (YYYY-MM-DD)"),
    end_date: Optional[str] = Query(None, description="End date filter (YYYY-MM-DD)"),
    min_value: Optional[float] = Query(None, ge=0, description="Minimum transaction value in AED"),
    max_value: Optional[float] = Query(None, ge=0, description="Maximum transaction value in AED"),
) -> TransactionListResponse:
    """List transactions with validation on pagination and date ranges."""
    try:
        return transaction_service.list_transactions(
            page=page,
            page_size=page_size,
            area=area,
            property_type=property_type,
            start_date=start_date,
            end_date=end_date,
            min_value=min_value,
            max_value=max_value,
        )
    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(exc),
        ) from exc


@router.get(
    "/summary",
    response_model=TransactionSummaryResponse,
    status_code=status.HTTP_200_OK,
    summary="Transaction Summary & KPIs",
    description="Calculate platform KPIs: total transactions, cumulative value, median value, and area count.",
)
async def get_summary() -> TransactionSummaryResponse:
    """Retrieve executive summary KPIs and distribution figures."""
    return transaction_service.get_summary()


@router.get(
    "/metadata",
    response_model=TransactionMetadataResponse,
    status_code=status.HTTP_200_OK,
    summary="Transaction Filter Metadata",
    description="Retrieve available distinct communities and property types for UI filters.",
)
async def get_metadata() -> TransactionMetadataResponse:
    """Retrieve available filter dictionaries."""
    return transaction_service.get_metadata()
