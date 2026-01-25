from typing import Optional

from google.adk.agents import LlmAgent
from google.adk.models import LlmResponse

from agent_engine.tools.web_search import google_search


def citation_callback(
    callback_context,
    llm_response: LlmResponse
) -> Optional[LlmResponse]:
    """
    Post-processes the LLM response.

    Google ADK passes `callback_context` as a keyword argument.
    The type is internal, so we do NOT import it.
    """
    return llm_response


AGENT_INSTRUCTIONS = """
You are the Logistics Agent.
Route: {extracted_entities}

1. **Search Strategy**: 
   You MUST perform a specific search using the `Google Search` tool. 
   Construct a query like: "current port congestion and vessel waiting times at [Origin Port] and [Destination Port] Jan 2026".

2. **Source Requirement**:
   - Every claim in your 'response' MUST be backed by a URL from the search tool.
   - If the search returns no specific data, summarize the *general* logistics outlook for that region and use "Maritime Intelligence Network" as the source.

3. **Strict Output**:
   Return ONLY JSON:
   {{
     "response": "Your technical summary.",
     "source": "List URLs or the fallback string mentioned above"
   }}
"""

logistics_agent = LlmAgent(
    name="logistics_agent",
    model="gemini-2.0-flash",
    instruction=AGENT_INSTRUCTIONS,
    tools=[google_search],
    output_key="logistics_analysis",
    after_model_callback=citation_callback
)