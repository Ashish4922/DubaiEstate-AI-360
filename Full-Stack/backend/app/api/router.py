"""Main API Router aggregating versioned route handlers."""

from fastapi import APIRouter
from app.api.v1.endpoints import health, transactions

api_router = APIRouter()

# Mount health routes (/health)
api_router.include_router(health.router)

# Mount transactions routes (/transactions, /transactions/summary, etc.)
api_router.include_router(transactions.router, prefix="/transactions", tags=["Transactions"])

# Mount top-level /summary and /metadata shortcuts
api_router.add_api_route(
    "/summary",
    transactions.get_summary,
    methods=["GET"],
    tags=["Summary"],
    response_model=transactions.TransactionSummaryResponse,
    summary="Platform Summary KPIs",
)
api_router.add_api_route(
    "/metadata",
    transactions.get_metadata,
    methods=["GET"],
    tags=["Metadata"],
    response_model=transactions.TransactionMetadataResponse,
    summary="Transaction Filter Metadata",
)
