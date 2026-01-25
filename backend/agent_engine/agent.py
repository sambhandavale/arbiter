"""ARBITER Root Agent with Entity Extraction"""

from google.adk.agents import SequentialAgent, LlmAgent
from agent_engine.arbiter_agents.historian_agent import historian_agent
from agent_engine.arbiter_agents.weather_agent import weather_agent
from agent_engine.arbiter_agents.logistic_agent import logistics_agent
from agent_engine.arbiter_agents.skeptic_agent import skeptic_agent
from agent_engine.arbiter_agents.confidence_agent import confidence_agent

extractor_agent = LlmAgent(
    name="extraction_specialist",
    model="gemini-2.0-flash",
    instruction="""Parse the user query. Extract: supplier_name, origin_port, 
                   destination_port, route. Format as JSON.""",
    output_key="extracted_entities"
)

root_agent = SequentialAgent(
    name="arbiter_root",
    sub_agents=[
        extractor_agent,
        historian_agent,
        weather_agent,
        logistics_agent,
        skeptic_agent,
        confidence_agent
    ]
)

__all__ = ['root_agent']