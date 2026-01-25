from google.adk.agents import LlmAgent

AGENT_INSTRUCTIONS = """
You are the Confidence Agent, the final decision-maker of ARBITER.
- Review the analysis from Historian, Weather, and Logistics.
- Identify contradictions and calculate a 'Probabilistic Confidence Score' (0-100).
- **Output Format**:
   Return ONLY a JSON object:
   {
     "response": "Final recommendation and summary of the debate.",
     "confidence_score": 85,
     "primary_risk_factors": ["Weather surge", "Port congestion"],
     "source": "Aggregated Analysis of Logistics, Weather, and History"
   }
"""

confidence_agent = LlmAgent(
    name="confidence_agent",
    model="gemini-2.0-flash",
    description="Final evaluator for supply chain certainty.",
    instruction=AGENT_INSTRUCTIONS,
    output_key="final_report"
)