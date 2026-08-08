# CivicAI - Intelligent Civic Complaint Platform

## Project Overview
CivicAI is an intelligent civic complaint management platform designed to help citizens report local problems while using AI to organize, prioritize, and route them to the right service teams.

## Problem Statement
City administrations receive thousands of complaints daily. Sorting them, assigning priorities, and directing them to the correct department manually is time-consuming and prone to human error, leading to delayed public responses.

## Solution
CivicAI allows citizens to report issues with text and images. Our AI engine instantly analyzes the complaint, categorizes it (e.g., Road, Water, Electricity), predicts the severity (Low, Medium, High, Critical), generates an actionable summary, and recommends the responsible department.

## AI Features
- **Text Classification**: Categorizes complaints into predefined civic departments.
- **Priority Prediction**: Evaluates urgency and severity.
- **AI Summarization**: Condenses long complaints into short operational summaries.
- **Image Analysis**: Detects visible issues in uploaded photos.
- **Image Consistency Check**: Compares the reported text with the uploaded image.
- **Authenticity Risk Check**: Assesses the likelihood of the image being AI-generated (fraud detection).

## Technology Stack
- **Frontend**: React, Vite, Tailwind CSS, Recharts
- **Backend**: Python, FastAPI, Motor
- **Database**: MongoDB
- **AI**: Gemini API (google-genai)

## Architecture
See `docs/architecture.md` for the system diagram.

## Installation & Running Locally
1. Clone the repository.
2. Setup Backend:
   ```bash
   cd backend
   python -m venv venv
   source venv/Scripts/activate
   pip install -r requirements.txt
   ```
3. Set Environment Variables in `backend/.env`:
   ```
   MONGODB_URI=mongodb://localhost:27017
   MONGO_DB_NAME=civic_ai
   GEMINI_API_KEY=your_api_key
   ```
4. Run Backend: `uvicorn app.main:app --reload`
5. Run Frontend:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## Demo Instructions
1. Open the web app.
2. Click "Report a Problem".
3. Enter a description like "Large pothole on the main road".
4. Click "Analyze & Continue". The AI will classify it as 'Road' and 'Critical'.
5. Submit the complaint.
6. Open the Admin Dashboard to see statistics and change the complaint status.
