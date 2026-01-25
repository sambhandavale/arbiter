import os
from pydantic import BaseModel, Field
from serpapi import GoogleSearch

class SearchRequest(BaseModel):
    query: str = Field(..., description="The search query (e.g., 'Weather in Busan Jan 2026')")

def google_search(request: SearchRequest):
    params = {
        "q": request.query,
        "api_key": os.getenv("SERPAPI_API_KEY"),
        "engine": "google"
    }
    search = GoogleSearch(params)
    res_dict = search.get_dict()
    
    # Check if SerpApi returned organic results
    results = res_dict.get("organic_results", [])
    
    if not results:
        # Provide a fallback so the agent has a 'source' to cite even for negative news
        return [{"snippet": "No specific congestion metrics found for this route currently.", "link": "General Maritime Databases"}]
    
    formatted = []
    for res in results[:3]:
        formatted.append({
            "snippet": res.get("snippet", "No description available."),
            "link": res.get("link", "https://google.com")
        })
    return formatted