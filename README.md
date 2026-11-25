# GradeGenie - Smart Student Performance Analyzer

An AI-Powered Academic Intelligence Platform.

## Architecture
- **Frontend**: React + Vite + Tailwind CSS
- **Backend API**: Node.js + Express + MongoDB
- **AI Service**: Python + FastAPI + scikit-learn + LangChain + Gemini

## Prerequisites
- Node.js (v18+)
- Python (v3.9+)
- MongoDB (running locally on port 27017 or update `.env` in server with Atlas URI)
- A GROQ API Key

## How to Run

To run the full platform, you need to start three separate servers. Open three different terminal windows in the root of the project:

### 1. Start the AI Microservice (Python)
```bash
cd ai-service
# Activate the virtual environment
.\venv\Scripts\activate   # On Windows
# source venv/bin/activate # On Mac/Linux

# Start FastAPI server on port 8000
python main.py
```

### 2. Start the Backend API Gateway (Node.js)
```bash
cd server
npm start
# Server runs on port 5000
```

### 3. Start the Frontend Application (React)
```bash
cd client
npm run dev
# Frontend runs on http://localhost:5173
```

## Environment Variables
Make sure you have your `.env` files set up:
- `server/.env`: Requires `MONGO_URI` and `PORT=5000`
- `ai-service/.env`: Requires `GEMINI_API_KEY` and `PORT=8000`
