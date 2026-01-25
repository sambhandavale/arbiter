import os
import sys
import firebase_admin
from firebase_admin import credentials, firestore, auth
from fastapi import FastAPI, HTTPException, Header, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
from dotenv import load_dotenv

# --- ADK INTEGRATION ---
from google.adk.cli.fast_api import get_fast_api_app

# --- 1. SETUP & CONFIGURATION ---
load_dotenv()

# Initialize Firebase Admin
if not firebase_admin._apps:
    cred = credentials.Certificate("service-account-key.json")
    firebase_admin.initialize_app(cred)

db = firestore.client()

# Set the directory where your agent logic is located
AGENT_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "agent_engine")

# Initialize the ADK-powered FastAPI app instance
# 'web=False' ensures we use the API server mode rather than the pre-built UI
app: FastAPI = get_fast_api_app(agents_dir=AGENT_DIR, web=False)

# ADD CORS: This fixes the "CORS Error" you saw in the browser
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- 2. DATA MODELS ---
class UserSignupRequest(BaseModel):
    email: str
    name: str
    company: str

class DebateRequest(BaseModel):
    prompt: str

# --- 3. SECURITY DEPENDENCY ---
async def get_current_user_uid(authorization: str = Header(...)):
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Unauthorized: Invalid format")
    
    token = authorization.split("Bearer ")[1]
    try:
        decoded_token = auth.verify_id_token(token)
        return decoded_token['uid']
    except Exception as e:
        raise HTTPException(status_code=401, detail="Unauthorized: Token expired")

# --- 4. API ENDPOINTS ---

@app.get("/health")
def health_check():
    return {"status": "running", "engine": "ADK API Server Online"}

@app.post("/api/signup")
async def create_user(user_data: UserSignupRequest, uid: str = Depends(get_current_user_uid)):
    try:
        doc_ref = db.collection('users').document(uid)
        doc_ref.set({
            "email": user_data.email,
            "name": user_data.name,
            "company": user_data.company,
            "last_login": firestore.SERVER_TIMESTAMP,
            "account_created": firestore.SERVER_TIMESTAMP
        }, merge=True)
        return {"status": "success", "uid": uid}
    except Exception as e:
        raise HTTPException(status_code=500, detail="Firestore Error")

@app.post("/api/login")
async def login_user(uid: str = Depends(get_current_user_uid)):
    try:
        user_ref = db.collection('users').document(uid)
        user_doc = user_ref.get()
        if not user_doc.exists:
            raise HTTPException(status_code=404, detail="User not found")

        user_ref.update({"last_login": firestore.SERVER_TIMESTAMP})
        return {"status": "success", "profile": user_doc.to_dict()}
    except Exception as e:
        raise HTTPException(status_code=500, detail="Login Sync Error")

# --- 5. EXECUTION ---
if __name__ == "__main__":
    import uvicorn
    # Launching via uvicorn so the CORS middleware is active
    uvicorn.run(app, host="0.0.0.0", port=8000)