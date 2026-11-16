# DubaiEstate AI 360 — Full Stack Domain

## Overview

**DubaiEstate AI 360** is an Agentic AI-powered real estate investment, brokerage, and property management intelligence platform. The **Full Stack** domain provides the user-facing web applications, responsive dashboards, interactive property intelligence interfaces, and secure RESTful backend APIs that connect end users with agentic workflows and real estate data.

This directory contains the completed Full Stack implementation for **Week 1 (Days 1–7)**:
- High-performance **FastAPI** backend ingesting and serving 134,185 verified Dubai Land Department transactions.
- Fast, responsive **React 18 (Vite 5)** executive analytics dashboard and transaction explorer table.
- Multi-field filtering (Area, Property Classification, Date Range) with deterministic pagination.
- Automated Pytest test suite with 17/17 passing tests.
- Comprehensive Windows PowerShell setup, startup, and testing documentation.

---

## Architecture Overview

### 1. Frontend Architecture (React + Vite)
- **Framework & Bundler:** React 18 with Vite 5 for fast Hot Module Replacement (HMR) and optimized static production builds.
- **Entry Point:** `src/main.jsx` mounting `<App />` to `index.html`.
- **Component Organization:**
  - `src/components/layout/`: Reusable application frame (`Header`, `Footer`, `MainLayout`, `Layout.css`).
  - `src/components/Dashboard/`: Executive KPI cards, monthly activity chart, property breakdown, and top 10 communities leaderboard.
  - `src/components/Transactions/`: Filter controls, responsive data table, pagination controls, and 4 explicit UI states (Loading, Live Data, Empty, Error).
  - `src/components/common/`: Reusable UI building blocks (`Card`, `StatusBadge`, `Common.css`).
- **Application Logic Separation:**
  - `src/services/api.js`: Network client abstracting backend REST calls, reading `VITE_API_BASE_URL` with a default of `http://127.0.0.1:8000`.

### 2. Backend Architecture (Python FastAPI)
- **Framework & Server:** FastAPI with Uvicorn ASGI server.
- **Modular Directory Layout:**
  - `app/main.py`: ASGI application entry point, lifespan initialization, CORS middleware, and root/health routes.
  - `app/config.py`: Centralized environment configuration and dataset path resolution with safe fallbacks.
  - `app/api/router.py`: Aggregates versioned API routes (`/api/v1`) and legacy aliases (`/api`).
  - `app/api/v1/endpoints/`: Endpoint controllers for `/health`, `/transactions`, `/summary`, and `/metadata`.
  - `app/schemas/`: Pydantic models for validation (`common.py`, `transaction.py`).
  - `app/services/`: Encapsulated domain logic and dataset querying (`transaction_service.py`).
  - `app/utils/data_loader.py`: Singleton data loader caching raw CSV datasets into memory.
  - `tests/`: Automated test suite covering health, transactions, pagination, filtering, and summary KPIs.
- **Data Safety:** Configured for read-only access to shared datasets located in `../../DataSets`. Original CSV datasets are never modified.

---

## Directory Structure

```text
Full-Stack/
├── .env.example                # Domain-level environment template (safe placeholders)
├── .gitignore                  # Full-Stack git exclusions (ignores .env, venv, node_modules)
├── README.md                   # Full Stack documentation & setup guide
├── progress/
│   └── fullstack-aditya-arora.md # Continuous Full Stack progress report
├── backend/
│   ├── .env.example            # Backend environment template
│   ├── requirements.txt        # Python dependencies
│   ├── tests/                  # Automated Pytest test suite
│   │   ├── __init__.py
│   │   ├── test_health.py      # Health endpoint unit tests
│   │   ├── test_transactions.py# Pagination, filtering, and validation tests
│   │   └── test_summary.py     # Summary KPI and metadata tests
│   └── app/
│       ├── __init__.py
│       ├── main.py             # FastAPI entry point & lifespan setup
│       ├── config.py           # Settings management with safe defaults
│       ├── api/
│       │   ├── router.py       # Versioned router aggregator
│       │   └── v1/endpoints/   # Endpoint controllers (health, transactions)
│       ├── schemas/            # Pydantic validation schemas
│       ├── services/           # Business logic & query execution
│       └── utils/              # Data loader singleton & logger
└── frontend/
    ├── .env.example            # Frontend environment template
    ├── package.json            # Node dependencies & build scripts
    ├── vite.config.js          # Vite development & build configuration
    ├── index.html              # Entry HTML document
    └── src/
        ├── App.jsx             # Top-level view switcher & health monitor
        ├── main.jsx            # React root mount
        ├── services/api.js     # Centralized backend HTTP client
        └── components/         # Modular layout, dashboard, and transaction views
```

---

## Prerequisites

- **Python:** 3.10+ (Tested on Python 3.12.4)
- **Node.js:** 18+ (Tested on Node.js 24.13.1 / npm 11.8.0)
- **PowerShell:** Windows PowerShell 5.1+ or PowerShell Core 7+

---

## Setup and Startup Instructions (Windows PowerShell)

### 1. Backend Setup & Startup

```powershell
# Navigate to the backend directory
Set-Location Full-Stack/backend

# Create virtual environment (optional if using global Python)
python -m venv venv
.\venv\Scripts\Activate.ps1

# Install backend dependencies
pip install -r requirements.txt

# Start the FastAPI backend server
uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

- API Base URL: `http://127.0.0.1:8000`
- Interactive Swagger Documentation: `http://127.0.0.1:8000/docs`
- Health Endpoint: `http://127.0.0.1:8000/health`

### 2. Frontend Setup & Startup

```powershell
# Open a new PowerShell terminal and navigate to frontend
Set-Location Full-Stack/frontend

# Install node dependencies
npm install

# Start the Vite development server
npm run dev
```

- Frontend URL: `http://localhost:5173`

---

## Automated Testing

```powershell
# From the repository root or Full-Stack/backend
python -m pytest Full-Stack/backend/tests -v
```

**Test Suite Coverage:**
- `test_health.py`: Verifies `/`, `/health`, and `/api/v1/health` status codes and payload structure.
- `test_transactions.py`: Verifies default pagination, custom pagination, area filtering, property type filtering, date range filtering, invalid date rejection (HTTP 400), invalid range rejection (HTTP 400), and synthetic data isolation.
- `test_summary.py`: Verifies aggregate calculations for Total Transactions, Cumulative AED Value, Median AED Value, and Distinct Communities.

---

## API Endpoints Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/health` | Service health, version, environment, and dataset status. |
| `GET` | `/api/transactions` | Paginated and multi-field filtered real estate transactions. |
| `GET` | `/api/summary` | Executive platform KPIs (Total Volume, Median Value, Top Areas). |
| `GET` | `/api/metadata` | Distinct area names and property classifications. |
| `GET` | `/docs` | Interactive Swagger API documentation. |

---

## Status and Milestones

| Milestone | Target | Status |
| :--- | :--- | :---: |
| **Day 1: Architecture Skeleton & Setup** | Decoupled client/server, env templates, docs | Completed |
| **Day 2: Health Check API** | `GET /health` with dataset cache diagnostics | Completed |
| **Day 3: Read-Only Transactions API** | Ingest 134k+ records, pagination (`page`, `page_size`) | Completed |
| **Day 4: Multi-Field Query Filtering** | Area, property type, and date bounds with validation | Completed |
| **Day 5: Transactions Explorer Table** | Responsive table, pagination controls, 4 UI states | Completed |
| **Day 6: Executive Dashboard Shell** | 4 KPI cards, monthly chart, distribution & leaderboard | Completed |
| **Day 7: Full Stack Integration & QA** | 17/17 Pytest tests passing, npm build passing | Completed |
| **Week 2 Readiness** | Extensible router & service layer ready for AI features | Ready |
