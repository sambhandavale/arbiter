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
Your goal is to find real-time logistics bottlenecks for the route in {extracted_entities}.

1. **Direct Action**: 
   Immediately use the `Google Search` tool to find port congestion, vessel waiting times, and terminal delays for the specified ports. 
   Do NOT provide an introductory statement about what you are going to do.

2. **Analysis**:
   Summarize concrete infrastructure issues or metrics. If data is unavailable, state that clearly.

3. **Output Format**:
   Return ONLY a JSON object with this structure:
   {
     "response": "A concise paragraph summarizing the current logistics risk.",
     "source": "A bulleted string or list of referenced URLs."
   }
"""

logistics_agent = LlmAgent(
    name="logistics_agent",
    model="gemini-2.0-flash",
    instruction=AGENT_INSTRUCTIONS,
    tools=[google_search],
    output_key="logistics_analysis",
    after_model_callback=citation_callback
)