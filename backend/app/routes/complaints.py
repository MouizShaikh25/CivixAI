from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
import uuid
from app.database.mongodb import get_database
from app.schemas.complaint import ComplaintCreate, ComplaintResponse, ComplaintUpdateStatus
from app.services.ai_service import AIAnalyzer

router = APIRouter(prefix="/api/complaints", tags=["Complaints"])

def generate_complaint_id():
    # Simple ID generation for demo purposes e.g., CMP-XXXX
    short_uuid = str(uuid.uuid4())[:4].upper()
    return f"CMP-{short_uuid}"

@router.post("/", response_model=ComplaintResponse)
async def create_complaint(complaint: ComplaintCreate):
    db = get_database()
    if db is None:
        raise HTTPException(status_code=500, detail="Database connection not initialized")
    
    now = datetime.utcnow()
    
    new_complaint = {
        "_id": str(uuid.uuid4()),
        "complaint_id": generate_complaint_id(),
        "description": complaint.description,
        "location": complaint.location.model_dump(),
        "image_url": complaint.image_url,
        "category": complaint.category,
        "priority": complaint.priority,
        "department": complaint.department,
        "summary": complaint.summary,
        "ai_reasoning": complaint.ai_reasoning,
        "ai_confidence": complaint.ai_confidence,
        "ai_status": "completed" if complaint.category else "pending",
        "image_analysis": complaint.image_analysis.model_dump() if complaint.image_analysis else None,
        "image_authenticity": complaint.image_authenticity.model_dump() if complaint.image_authenticity else None,
        "image_consistency": complaint.image_consistency.model_dump() if complaint.image_consistency else None,
        "status": "Open",
        "assigned_to": None,
        "created_at": now,
        "updated_at": now,
        "resolved_at": None
    }
    
    await db.complaints.insert_one(new_complaint)
    return new_complaint

@router.get("/", response_model=List[ComplaintResponse])
async def get_complaints():
    db = get_database()
    complaints = await db.complaints.find().sort("created_at", -1).to_list(1000)
    return complaints

@router.get("/{complaint_id}", response_model=ComplaintResponse)
async def get_complaint(complaint_id: str):
    db = get_database()
    complaint = await db.complaints.find_one({"complaint_id": complaint_id})
    if not complaint:
        raise HTTPException(status_code=404, detail="Complaint not found")
    return complaint

@router.patch("/{complaint_id}/status", response_model=ComplaintResponse)
async def update_complaint_status(complaint_id: str, status_update: ComplaintUpdateStatus):
    db = get_database()
    
    update_data = {
        "status": status_update.status,
        "updated_at": datetime.utcnow()
    }
    if status_update.assigned_to is not None:
        update_data["assigned_to"] = status_update.assigned_to
        
    if status_update.status == "Resolved":
        update_data["resolved_at"] = datetime.utcnow()
        
    result = await db.complaints.find_one_and_update(
        {"complaint_id": complaint_id},
        {"$set": update_data},
        return_document=True
    )
    
    if not result:
        raise HTTPException(status_code=404, detail="Complaint not found")
        
    return result

class AnalyzeRequest(BaseModel):
    description: str
    image_url: Optional[str] = None

@router.post("/analyze")
async def analyze_complaint_text(request: AnalyzeRequest):
    result = AIAnalyzer.analyze_complaint(request.description, request.image_url)
    return result

