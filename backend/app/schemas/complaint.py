from pydantic import BaseModel, Field
from typing import Optional, Dict, Any
from datetime import datetime

class Location(BaseModel):
    address: str
    latitude: Optional[float] = None
    longitude: Optional[float] = None

class ImageAnalysis(BaseModel):
    issue_detected: bool = False
    category: Optional[str] = None
    severity: Optional[str] = None
    description: Optional[str] = None
    reason: Optional[str] = None # If issue not detected or unclear

class ImageAuthenticity(BaseModel):
    status: str = "Uncertain" # Likely Real, Possible AI-generated, Uncertain
    risk_score: Optional[float] = None
    warning: Optional[str] = None

class ImageConsistency(BaseModel):
    status: str = "Unknown" # High, Low, Unknown
    score: Optional[float] = None
    message: Optional[str] = None

class ComplaintCreate(BaseModel):
    description: str = Field(..., description="The main text of the complaint")
    location: Location
    image_url: Optional[str] = None
    
    category: Optional[str] = None
    priority: Optional[str] = None
    department: Optional[str] = None
    
    summary: Optional[str] = None
    ai_reasoning: Optional[str] = None
    ai_confidence: Optional[float] = None
    
    image_analysis: Optional[ImageAnalysis] = None
    image_authenticity: Optional[ImageAuthenticity] = None
    image_consistency: Optional[ImageConsistency] = None

class ComplaintUpdateStatus(BaseModel):
    status: str # Open, Assigned, In Progress, Resolved, Rejected
    assigned_to: Optional[str] = None

class ComplaintResponse(BaseModel):
    id: str = Field(alias="_id")
    complaint_id: str
    description: str
    location: Location
    image_url: Optional[str] = None
    
    category: Optional[str] = None
    priority: Optional[str] = None
    department: Optional[str] = None
    
    summary: Optional[str] = None
    ai_reasoning: Optional[str] = None
    ai_confidence: Optional[float] = None
    ai_status: str = "pending" # pending, completed, failed
    
    image_analysis: Optional[ImageAnalysis] = None
    image_authenticity: Optional[ImageAuthenticity] = None
    image_consistency: Optional[ImageConsistency] = None
    
    status: str = "Open"
    assigned_to: Optional[str] = None
    
    created_at: datetime
    updated_at: datetime
    resolved_at: Optional[datetime] = None

    class Config:
        populate_by_name = True
