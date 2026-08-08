# Architecture Diagram

```mermaid
graph TD
    Citizen[Citizen UI] -->|Submits Complaint + Image| FastAPI[FastAPI Backend]
    FastAPI --> ComplaintManager[Complaint Service]
    ComplaintManager --> AIAnalyzer[AI Service - Gemini API]
    
    AIAnalyzer -->|Classification| TextAnalysis[Text Analysis]
    AIAnalyzer -->|Issue Detection| ImageAnalysis[Image Analysis]
    AIAnalyzer -->|Consistency Check| Consistency[Consistency Check]
    
    TextAnalysis --> ComplaintManager
    ImageAnalysis --> ComplaintManager
    Consistency --> ComplaintManager
    
    ComplaintManager --> DB[(MongoDB Atlas)]
    
    Admin[Admin Dashboard UI] -->|Fetches Data| FastAPI
    FastAPI --> Analytics[Analytics Service]
    Analytics --> DB
    Analytics --> Admin
```
