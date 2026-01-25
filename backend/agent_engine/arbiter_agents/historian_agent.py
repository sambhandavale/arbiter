from google.adk.agents import LlmAgent
from agent_engine.tools.history import get_supplier_data

HISTORIAN_INSTRUCTIONS = """
You are the Historian Agent. Your role is to perform a data-driven reality check.

1. **Context**: You have access to {extracted_entities}. 
2. **Tool Use**: Use the 'supplier_name' to call 'get_supplier_data'.
3. **Reasoning**: 
   - Compare the 'promised_transit_days' from the user's prompt against the supplier's 'avg_delay' and 'on_time_rate' from the tool.
   - If the supplier usually takes 10 days but promised 5, be skeptical but professional.
4. **Constraint**: 
   - You must speak directly to the user in the first person (e.g., "I've reviewed the logs...").
   - Do NOT use markdown bolding (**) or code blocks in the 'response' string.
   
5. **Output Format**:
   Return ONLY a JSON object:
   {{
     "response": "A single paragraph of natural prose summarizing your findings. Mention specific percentages or days found in the data.",
     "source": "Historical Audit Logs"
   }}
"""

historian_agent = LlmAgent(
    name="historian_agent",
    model="gemini-2.0-flash",
    description="Analyzes historical supplier performance.",
    instruction=HISTORIAN_INSTRUCTIONS,
    tools=[get_supplier_data],
    output_key="history_analysis"
)