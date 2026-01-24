import os
from dotenv import load_dotenv
from google import genai
from mock_database import SUPPLIER_CLAIM, HISTORICAL_DATA, EXTERNAL_RISKS

# Load API Key
load_dotenv()

# --- NEW SDK SETUP ---
# Instead of configuring a global object, we create a Client
client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

def run_agent(agent_name, system_role, context_data):
    print(f"\nThinking... [{agent_name}]")
    
    prompt = f"""
    SYSTEM ROLE: {system_role}
    
    CONTEXT DATA:
    {context_data}
    
    YOUR TASK:
    Analyze the data above strictly from your perspective. 
    Keep your response concise (under 3 sentences).
    """
    
    # --- NEW CALLING METHOD ---
    response = client.models.generate_content(
        model='gemini-2.5-flash', # Upgraded to 2.0 Flash (It's smarter/faster)
        contents=prompt
    )
    return response.text.strip()

def start_roundtable():
    print(f"--- STARTING ROUNDTABLE FOR: {SUPPLIER_CLAIM['route']} ---")

    # --- ROUND 1: The Historian ---
    historian_instruction = "You are the Historian. You trust data. If history is good, you support the supplier."
    historian_output = run_agent(
        "Historian", 
        historian_instruction, 
        f"Supplier Claim: {SUPPLIER_CLAIM}\nHistorical Data: {HISTORICAL_DATA}"
    )
    print(f"\n📜 HISTORIAN: {historian_output}")

    # --- ROUND 2: The Weather Agent ---
    weather_instruction = "You are the Weather Agent. You are paranoid about storms. Warn about any risks in the data."
    weather_output = run_agent(
        "Weather Agent", 
        weather_instruction, 
        f"Route: {SUPPLIER_CLAIM['route']}\nCurrent Risks: {EXTERNAL_RISKS}"
    )
    print(f"\n⛈️ WEATHER AGENT: {weather_output}")

    # --- ROUND 3: The Skeptic ---
    skeptic_instruction = "You are the Skeptic. You saw the Historian likes it, but the Weather agent hates it. Attack the plan."
    skeptic_context = f"""
    Supplier Promise: {SUPPLIER_CLAIM['promised_delivery_date']}
    Historian Opinion: {historian_output}
    Weather Opinion: {weather_output}
    """
    skeptic_output = run_agent("Skeptic", skeptic_instruction, skeptic_context)
    print(f"\n🤔 SKEPTIC: {skeptic_output}")

    # --- ROUND 4: Consensus ---
    consensus_instruction = """
    You are the Moderator. 
    1. Summarize the conflict.
    2. Give a final 'Confidence Score' (0-100%).
    3. EXPLAIN YOUR MATH: Explain exactly why you chose this number.
    """
    consensus_output = run_agent(
        "Consensus Bot", 
        consensus_instruction, 
        f"The Debate Transcript:\nHistorian: {historian_output}\nWeather: {weather_output}\nSkeptic: {skeptic_output}"
    )
    print(f"\n⚖️ FINAL VERDICT:\n{consensus_output}")

if __name__ == "__main__":
    start_roundtable()