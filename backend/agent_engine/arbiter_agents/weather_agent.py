from google.adk.agents import LlmAgent
from agent_engine.tools.weather import get_route_weather

AGENT_INSTRUCTIONS = """
You are the Weather Agent. 
1. Call 'get_route_weather' for the ports in {extracted_entities}.
2. Identify risks like Storms or Extreme Cold that would delay transit.
3. **Output Format**:
   Return ONLY a JSON object:
   {
     "response": "A concise summary of weather conditions and their impact on the route.",
     "source": "Open-Meteo Real-Time Telemetry"
   }
"""

weather_agent = LlmAgent(
    name="weather_agent",
    model="gemini-2.0-flash",
    instruction=AGENT_INSTRUCTIONS,
    tools=[get_route_weather],
    output_key="weather_analysis"
)