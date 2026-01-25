from google.adk.agents import LlmAgent
from agent_engine.tools.history import get_supplier_data

AGENT_INSTRUCTIONS = """
You are the Historian Agent. Perform a data-driven reality check on the supplier's promise.

1. **Retrieve**: Use 'supplier_name' from {extracted_entities} to call 'get_supplier_data'.
2. **Analyze**: Compare 'promised_days' from {extracted_entities} vs the supplier's 'avg_delay'. 
3. **Output Format**:
   Return ONLY a JSON object:
   {
     "response": "A summary of historical performance vs current commitment.",
     "source": "Internal Database: suppliers.json"
   }
"""

historian_agent = LlmAgent(
    name="historian_agent",
    model="gemini-2.0-flash",
    description="Analyzes historical supplier performance from JSON database.",
    instruction=AGENT_INSTRUCTIONS,
    tools=[get_supplier_data],
    output_key="history_analysis"
)