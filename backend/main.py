
# Code by me - Advik

import os
import firebase_admin
from firebase_admin import credentials, firestore, auth
from fastapi import FastAPI, HTTPException, Header, Depends
from pydantic import BaseModel
from typing import Optional
from dotenv import load_dotenv
from fastapi.middleware.cors import CORSMiddleware

# --- 1. SETUP & CONFIGURATION ---

# Load environment variables (useful if you have other keys in .env)
load_dotenv()

# Initialize Firebase Admin
# CRITICAL: Make sure 'service-account-key.json' is in the same folder as this file.
# Do NOT upload this JSON file to GitHub.
if not firebase_admin._apps:
    cred = credentials.Certificate("service-account-key.json")
    firebase_admin.initialize_app(cred)

db = firestore.client()
app = FastAPI()

# ADD THIS: Allow your Next.js app to talk to this Python server
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"], # Your Next.js URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- 2. DATA MODELS (Pydantic) ---

class UserSignupRequest(BaseModel):
    email: str
    name: str
    company: str

class CommitmentRequest(BaseModel):
    supplier_name: str
    promised_delivery_date: str  # Format: YYYY-MM-DD
    quantity: int
    origin_destination_route: str
    cost: float
    contract_penalty_terms: Optional[str] = None  # Optional field

class AgentMessageRequest(BaseModel):
    agent_name: str
    message: str
    # Timestamp is handled by the server automatically

# --- 3. SECURITY & AUTHENTICATION ---




# DEVELOPMENT_MODE = os.getenv("DEVELOPMENT_MODE", "false").lower() == "true"


async def get_current_user_uid(authorization: str = Header(...)):
    """
    STRICT AUTH: Requires a valid Firebase Bearer Token from the frontend.
    """
    # 1. Check if the header exists and follows "Bearer <token>" format
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(
            status_code=401, 
            detail="Unauthorized: Missing or invalid token format"
        )
    
    # 2. Extract the actual token
    token = authorization.split("Bearer ")[1]
    
    try:
        # 3. Verify the token with Firebase Admin SDK
        # This checks if the token is expired, forged, or belongs to another project
        decoded_token = auth.verify_id_token(token)
        
        # 4. Return the real Firebase UID
        return decoded_token['uid']
    
    except Exception as e:
        print(f"Firebase Auth Error: {e}")
        raise HTTPException(
            status_code=401, 
            detail="Unauthorized: Token is invalid or expired"
        )

# --- 4. API ENDPOINTS ---

@app.get("/")
def read_root():
    return {"status": "running", "message": "Adversarial AI Backend is Online"}

# Endpoint: Create or Update User Profile
# Path: /users/{uid}
@app.post("/api/signup")
async def create_user(
    user_data: UserSignupRequest, 
    uid: str = Depends(get_current_user_uid) # Now strictly requires a real UID
):
    try:
        doc_ref = db.collection('users').document(uid)
        
        doc_ref.set({
            "email": user_data.email,
            "name": user_data.name,
            "company": user_data.company,
            "last_login": firestore.SERVER_TIMESTAMP,
            "account_created": firestore.SERVER_TIMESTAMP
        }, merge=True)
        
        return {"status": "success", "uid": uid, "message": "User profile successfully synced with Firestore"}
    except Exception as e:
        print(f"Firestore Error: {e}")
        raise HTTPException(status_code=500, detail="Internal Server Error: Could not save user data")
    

# --- ADD THIS TO YOUR API ENDPOINTS SECTION ---
@app.post("/api/login")
async def login_user(uid: str = Depends(get_current_user_uid)):
    """
    Endpoint: Sign In / Session Start
    The frontend sends the Firebase Token, this verifies it and returns user data.
    """
    try:
        # 1. Look up the user in Firestore using the UID from the token
        user_ref = db.collection('users').document(uid)
        user_doc = user_ref.get()

        if not user_doc.exists:
            # This happens if they authenticated with Firebase but haven't 'signed up' in our DB
            raise HTTPException(status_code=404, detail="User profile not found. Please sign up first.")

        # 2. Update only the last_login timestamp
        user_ref.update({
            "last_login": firestore.SERVER_TIMESTAMP
        })

        # 3. Return the user profile data to the frontend
        return {
            "status": "success",
            "uid": uid,
            "profile": user_doc.to_dict()
        }

    except HTTPException as he:
        raise he
    except Exception as e:
        print(f"Login Sync Error: {e}")
        raise HTTPException(status_code=500, detail="Internal Server Error during login sync")
    
    
# Endpoint: Add a New Supplier Commitment (The Core Input)
# Path: /users/{uid}/commitments/{itemId}
# @app.post("/api/commitments")
# async def add_commitment(
#     commitment: CommitmentRequest, 
#     uid: str = Depends(get_current_user_uid)
# ):
#     try:
#         user_ref = db.collection('users').document(uid)
        
#         # Add the commitment to the sub-collection
#         # Firestore automatically generates a unique ID for the document
#         update_time, new_doc_ref = user_ref.collection('commitments').add({
#             "supplier": commitment.supplier_name,
#             "delivery_date": commitment.promised_delivery_date,
#             "quantity": commitment.quantity,
#             "route": commitment.origin_destination_route,
#             "cost": commitment.cost,
#             "contract_terms": commitment.contract_penalty_terms or "None",
#             "status": "Analyzing",  # Initial status
#             "created_at": firestore.SERVER_TIMESTAMP
#         })
        
#         return {
#             "status": "success", 
#             "itemId": new_doc_ref.id, 
#             "message": "Commitment logged. Ready for Agent Analysis."
#         }
#     except Exception as e:
#         raise HTTPException(status_code=500, detail=str(e))

# # Endpoint: Store an Agent's Argument (For the Roundtable)
# # Path: /users/{uid}/commitments/{itemId}/agentDebate/{msgId}
# @app.post("/api/commitments/{item_id}/debate")
# async def add_agent_argument(
#     item_id: str, 
#     agent_msg: AgentMessageRequest, 
#     # uid: str = Depends(get_current_user_uid)
#     uid: str = "test_user_123"                 # <--- Hardcode a test ID
# ):
#     try:
#         # 1. Reference the specific commitment
#         commitment_ref = db.collection('users').document(uid)\
#                            .collection('commitments').document(item_id)
        
#         # 2. Verify it exists
#         if not commitment_ref.get().exists:
#             raise HTTPException(status_code=404, detail="Commitment ID not found")

#         # 3. Add the agent's message to the debate sub-collection
#         msg_ref = commitment_ref.collection('agentDebate').add({
#             "agent_name": agent_msg.agent_name,
#             "message": agent_msg.message,
#             "timestamp": firestore.SERVER_TIMESTAMP
#         })
        
#         return {"status": "success", "msgId": msg_ref[1].id}
#     except Exception as e:
#         raise HTTPException(status_code=500, detail=str(e))

# --- 5. HOW TO RUN ---
# Terminal command: uvicorn main:app --reload