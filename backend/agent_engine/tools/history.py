import os
import json
from pydantic import BaseModel, Field

class SupplierLookupRequest(BaseModel):
    supplier_name: str = Field(..., description="Name of supplier, e.g. 'Samsung'")

def get_supplier_data(request: SupplierLookupRequest):
    """Finds a supplier's record in the local JSON database."""
    current_dir = os.path.dirname(__file__)
    file_path = os.path.join(current_dir, "..", "suppliers.json")
    
    try:
        with open(file_path, "r") as f:
            suppliers_db = json.load(f)
        
        match = next((s for s in suppliers_db if s["supplier"]["name"].lower() == request.supplier_name.lower()), None)
        
        if match:
            # Only return relevant historical fields to prevent 'noise'
            hp = match["historical_performance"]
            return {
                "name": match["supplier"]["name"],
                "on_time_rate": f"{hp['on_time_rate'] * 100}%",
                "avg_delay": hp["average_delay_days"],
                "last_status": hp["last_delivery_status"],
                "promised_days": match["logistics"]["estimated_transit_days"]
            }
        return {"error": f"Supplier '{request.supplier_name}' not found."}
    except Exception as e:
        return {"error": str(e)}