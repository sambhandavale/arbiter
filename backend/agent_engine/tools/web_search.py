import os
from pydantic import BaseModel, Field
from serpapi import GoogleSearch

class SearchRequest(BaseModel):
    query: str = Field(..., description="The search query (e.g., 'Weather in Busan Jan 2026')")

def google_search(request: SearchRequest):
    """Searches the live web for real-time weather or port congestion data."""
    params = {
        "q": request.query,
        "api_key": os.getenv("SERPAPI_API_KEY"),
    }
    search = GoogleSearch(params)
    results = search.get_dict()
    
    # Return a snippet of the top results for the agent to read
    snippets = [res.get("snippet") for res in results.get("organic_results", [])[:3]]
    return "\n".join(snippets) if snippets else "No real-time data found."