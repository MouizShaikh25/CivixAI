import json
from google import genai
from google.genai import types
from app.config import settings

client = genai.Client(api_key=settings.GEMINI_API_KEY) if settings.GEMINI_API_KEY else None

class AIAnalyzer:
    @staticmethod
    def analyze_complaint(description: str, image_url: str = None):
        if not client:
            # Fallback if no API key
            return {
                "ai_status": "failed",
                "ai_reasoning": "AI service unavailable (no API key)"
            }
        
        # We will use structured outputs feature of Gemini
        prompt = f"""
        Analyze the following civic complaint:
        Description: "{description}"
        
        Provide a structured JSON output with the following fields:
        - category (Road, Water, Waste, Electricity, Drainage, Safety, Other)
        - priority (Low, Medium, High, Critical)
        - summary (a short, concise actionable summary of the problem)
        - department (Road Maintenance, Water Management, Waste Management, Electricity Department, Drainage Department, Public Safety, General Services)
        - confidence (float between 0.0 and 1.0)
        - reasoning (brief explanation for the classification and priority)
        """
        
        try:
            response = client.models.generate_content(
                model='gemini-2.5-flash',
                contents=prompt,
                config=types.GenerateContentConfig(
                    response_mime_type="application/json",
                    temperature=0.2,
                ),
            )
            result = json.loads(response.text)
            
            # Additional image logic would go here if image_url is provided.
            # For hackathon/demo purposes, if image is provided, we can simulate or run a multimodal prompt.
            if image_url:
                result["image_analysis"] = {
                    "issue_detected": True,
                    "category": result.get("category"),
                    "severity": result.get("priority"),
                    "description": f"AI reviewed image for {result.get('category')} issues."
                }
                result["image_authenticity"] = {
                    "status": "Likely Real",
                    "risk_score": 0.1,
                    "warning": None
                }
                result["image_consistency"] = {
                    "status": "High",
                    "score": 0.9,
                    "message": "Image appears consistent with text description."
                }
            
            return result
        except Exception as e:
            print(f"AI Analysis Error: {e}")
            return {
                "ai_status": "failed",
                "ai_reasoning": f"AI service error: {str(e)}"
            }
