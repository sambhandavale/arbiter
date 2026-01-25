import os
from pydantic import BaseModel, Field
from serpapi import GoogleSearch

class SearchRequest(BaseModel):
    query: str = Field(..., description="The search query for logistics data.")

def google_search(request: SearchRequest):
    """Searches live web and returns structured data for grounding."""
    params = {
        "q": request.query,
        "api_key": os.getenv("SERPAPI_API_KEY"),
        "engine": "google"
    }
    
    search = GoogleSearch(params)
    results = search.get_dict().get("organic_results", [])
    
    # Return formatted snippets for the agent to 'read' and 'cite'
    formatted_results = []
    for res in results[:3]:
        formatted_results.append({
            "title": res.get("title"),
            "link": res.get("link"),
            "snippet": res.get("snippet")
        })
        
    return formatted_results