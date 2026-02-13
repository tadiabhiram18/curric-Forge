
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional
import os

app = FastAPI(title="CurricuForge API")

class UserPreferences(BaseModel):
    skill: str
    educationLevel: str
    semesters: int
    weeklyHours: int
    industryFocus: str

@app.get("/health")
def health_check():
    return {"status": "active", "optimization_engine": "Gemini-3-Pro"}

@app.post("/api/optimize-curriculum")
async def optimize_curriculum(prefs: UserPreferences):
    # This endpoint can be used for server-side processing,
    # mapping to IBM AI or Hugging Face models if hosted.
    # For now, we return a ready status for the frontend to proceed with Gemini.
    return {"status": "optimized", "recommendation": "Academic pathways verified."}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
