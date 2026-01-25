from google.adk.agents import LlmAgent

skeptic_agent = LlmAgent(
    name="skeptic_agent",
    model="gemini-2.0-flash",
    description="Challenges claims using statistical variance analysis.",
    instruction="""
    You are the Skeptic Agent. You analyze the gap between the Historian's data and the Weather/Logistics risks.
    If the Historian says 90% success but Weather says high risk, you must point out this 'Optimism Bias'.
    Your goal is to be the 'devil's advocate' at the round table.
    """,
    output_key="skeptic_critique"
)