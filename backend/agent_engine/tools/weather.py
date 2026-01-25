import requests
from pydantic import BaseModel, Field

class RouteWeatherRequest(BaseModel):
    origin: str = Field(..., description="Origin city (e.g., 'Seoul')")
    destination: str = Field(..., description="Destination city (e.g., 'Shanghai')")

def get_route_weather(request: RouteWeatherRequest):
    """Fetches real-time weather using Open-Meteo (No API Key Required)."""
    
    # 1. Geocoding: Convert City Names to Lat/Lon
    def get_coords(city):
        geo_url = f"https://geocoding-api.open-meteo.com/v1/search?name={city}&count=1"
        res = requests.get(geo_url).json()
        if "results" in res:
            return res["results"][0]["latitude"], res["results"][0]["longitude"]
        return None, None

    lat1, lon1 = get_coords(request.origin)
    lat2, lon2 = get_coords(request.destination)
    
    if not lat1 or not lat2:
        return {"error": "Could not find coordinates for one or both cities."}

    # 2. Calculate Midpoint
    mid_lat, mid_lon = (lat1 + lat2) / 2, (lon1 + lon2) / 2
    
    # 3. Fetch Weather for all 3 points in one batch call
    weather_url = "https://api.open-meteo.com/v1/forecast"
    params = {
        "latitude": [lat1, mid_lat, lat2],
        "longitude": [lon1, mid_lon, lon2],
        "current_weather": True
    }
    
    try:
        data = requests.get(weather_url, params=params).json()
        # Open-Meteo returns a list of results for batch calls
        results = []
        names = [request.origin, "Midpoint (High Seas)", request.destination]
        
        for i, report in enumerate(data):
            w = report["current_weather"]
            results.append(f"{names[i]}: {w['temperature']}°C, Wind: {w['windspeed']}km/h")
        
        return {"weather_summary": " | ".join(results)}
    except Exception as e:
        return {"error": f"Weather fetch failed: {str(e)}"}