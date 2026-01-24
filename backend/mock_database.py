# mock_database.py

# 1. The Supplier's Promise (The thing being debated)
SUPPLIER_CLAIM = {
    "supplier_id": "SUP-001",
    "route": "Shenzhen to Los Angeles",
    "promised_delivery_date": "2024-10-15",
    "shipping_method": "Sea Freight"
}

# 2. Historical Data (For the Historian Agent)
# This data looks "Good" - supporting the supplier
HISTORICAL_DATA = {
    "average_delivery_days": 14,
    "on_time_rate": "98%",
    "last_delay": "None in past 6 months"
}

# 3. Weather/External Data (For the Weather/Logistics Agents)
# This data looks "Bad" - contradicting the supplier
EXTERNAL_RISKS = {
    "forecast": "Typhoon Koinu forming in Philippine Sea",
    "impact_probability": "High",
    "port_status": "Los Angeles Port experiencing 3-day backlog"
}