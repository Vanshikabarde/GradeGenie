import os
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from openai import OpenAI

router = APIRouter()


class PredictionRequest(BaseModel):
    attendance: float
    marks: float


class ChatRequest(BaseModel):
    query: str


@router.post("/predict")
async def predict_score(req: PredictionRequest):

    risk = "Safe"

    if req.attendance < 60:
        risk = "High Risk"
    elif req.attendance < 75:
        risk = "Moderate"

    return {
        "predictedScore": min(req.marks + 5, 100),
        "riskLevel": risk,
        "confidence": 0.85
    }


@router.post("/chat")
async def chat_with_ai(req: ChatRequest):

    api_key = os.getenv("GROQ_API_KEY")

    if not api_key:
        raise HTTPException(
            status_code=500,
            detail="GROQ_API_KEY not found in .env file"
        )

    try:
        client = OpenAI(
            api_key=api_key,
            base_url="https://api.groq.com/openai/v1"
        )

        completion = client.chat.completions.create(
            model="openai/gpt-oss-20b",
            messages=[
                {
                    "role": "system",
                    "content": (
                        "You are GradeGenie, an academic intelligence "
                        "assistant. Answer student performance and "
                        "academic queries in a helpful, concise and "
                        "professional manner."
                    )
                },
                {
                    "role": "user",
                    "content": req.query
                }
            ]
        )

        return {
            "response": completion.choices[0].message.content
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Groq API Error: {str(e)}"
        )