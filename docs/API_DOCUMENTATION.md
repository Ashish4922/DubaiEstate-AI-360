# DubaiEstate AI 360 — API Documentation (Week 1)

**Base URL:** `http://127.0.0.1:8000`  
**Interactive Swagger UI:** `http://127.0.0.1:8000/docs`  
**ReDoc UI:** `http://127.0.0.1:8000/redoc`

---

## 1. Health Endpoints

### `GET /health` (and `GET /api/v1/health`)
Returns operational availability, environment metadata, and dataset cache diagnostics.

- **Status Code:** `200 OK`
- **Response Model:** `HealthResponse`

#### Example Response:
```json
{
  "status": "healthy",
  "app": "DubaiEstate AI 360 API",
  "version": "0.1.0",
  "environment": "development",
  "dataset_loaded": true,
  "total_records": 134185
}
```

---

## 2. Transactions API

### `GET /api/transactions` (and `GET /api/v1/transactions`)
Query real estate transactions with deterministic pagination and multi-field filtering.

#### Query Parameters:
| Parameter | Type | Required | Default | Description | Validation |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `page` | `int` | No | `1` | Page number (1-based index) | Must be `>= 1` |
| `page_size` | `int` | No | `20` | Records per page | `1 <= page_size <= 100` |
| `area` | `string` | No | `null` | Filter by area / community name | Case-insensitive substring match |
| `property_type` | `string` | No | `null` | Property classification or subtype | Matches `PROP_TYPE_EN` or `PROP_SB_TYPE_EN` |
| `start_date` | `string` | No | `null` | Chronological start date | Format: `YYYY-MM-DD` |
| `end_date` | `string` | No | `null` | Chronological end date | Format: `YYYY-MM-DD` |
| `min_value` | `float` | No | `null` | Minimum transaction value in AED | Must be `>= 0` |
| `max_value` | `float` | No | `null` | Maximum transaction value in AED | Must be `>= 0` |

#### Example Request:
```http
GET /api/transactions?area=Dubai%20Marina&property_type=Unit&start_date=2026-01-01&end_date=2026-03-31&page=1&page_size=2
```

#### Example Response (`200 OK`):
```json
{
  "success": true,
  "total": 1284,
  "page": 1,
  "page_size": 2,
  "total_pages": 642,
  "items": [
    {
      "transaction_number": "102-1200-2026",
      "instance_date": "2026-01-05 11:22:45",
      "group_en": "Sales",
      "procedure_en": "Sell - Pre registration",
      "is_offplan_en": "Off-Plan",
      "is_free_hold_en": "Free Hold",
      "usage_en": "Residential",
      "area_en": "Dubai Marina",
      "prop_type_en": "Unit",
      "prop_sb_type_en": "Flat",
      "trans_value": 2450000.0,
      "procedure_area": 98.5,
      "actual_area": 98.5,
      "rooms_en": "2 B/R",
      "parking": 1.0,
      "nearest_metro_en": "DMCC Metro Station",
      "nearest_mall_en": "Dubai Marina Mall",
      "nearest_landmark_en": "Marina Walk",
      "total_buyer": 1.0,
      "total_seller": 1.0,
      "master_project_en": "Dubai Marina",
      "project_en": "Marina Gate II"
    }
  ]
}
```

#### Error Responses:
- **`400 Bad Request`** (Invalid date format):
  ```json
  {
    "detail": "Invalid date format for 'start_date': '2026-99-99'. Expected format is YYYY-MM-DD."
  }
  ```
- **`400 Bad Request`** (Reversed chronological date range):
  ```json
  {
    "detail": "start_date cannot be chronologically after end_date."
  }
  ```
- **`422 Unprocessable Entity`** (Out-of-bounds pagination):
  ```json
  {
    "detail": [
      {
        "type": "greater_than_equal",
        "loc": ["query", "page"],
        "msg": "Input should be greater than or equal to 1"
      }
    ]
  }
  ```

---

## 3. Summary & KPI Analytics API

### `GET /api/summary` (and `GET /api/v1/summary`)
Calculates platform-wide aggregate KPIs and distribution figures for the executive dashboard.

- **Status Code:** `200 OK`
- **Response Model:** `TransactionSummaryResponse`

#### Example Response:
```json
{
  "success": true,
  "total_transactions": 134185,
  "total_value_aed": 410121700853.05,
  "median_value_aed": 1410000.0,
  "average_value_aed": 3056389.99,
  "distinct_areas": 253,
  "distinct_property_types": 3,
  "monthly_activity": [
    {
      "month": "2026-01",
      "count": 24890,
      "total_value_aed": 72450123400.5
    }
  ],
  "property_type_breakdown": [
    {
      "property_type": "Unit",
      "count": 105420,
      "percentage": 78.56
    },
    {
      "property_type": "Building",
      "count": 18200,
      "percentage": 13.56
    },
    {
      "property_type": "Land",
      "count": 10565,
      "percentage": 7.87
    }
  ],
  "top_areas": [
    {
      "area": "Al Barsha South Fourth",
      "count": 11842,
      "total_value_aed": 19485002130.0,
      "median_value_aed": 1250000.0
    }
  ]
}
```

---

## 4. Metadata API

### `GET /api/metadata` (and `GET /api/v1/metadata`)
Extracts available distinct area names and property classifications for search autocompletion.

- **Status Code:** `200 OK`
- **Response Model:** `TransactionMetadataResponse`
