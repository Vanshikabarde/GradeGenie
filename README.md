# 🎓 GradeGenie — Smart Student Performance Analyzer

**GradeGenie** is an AI-powered academic intelligence platform designed to help educators and students analyze academic performance, identify students who may be at risk, understand attendance and marks trends, and interact with an AI-powered academic assistant.

🔗 **Live Demo:** https://grade-genie-theta.vercel.app

---

## 🚀 Key Features

- 📊 **Student Performance Analysis** — Analyze academic performance using marks and attendance data.
- 🎯 **Performance Prediction** — Predict student performance based on academic inputs.
- ⚠️ **Risk-Level Detection** — Classify students into risk categories such as Safe, Moderate, and High Risk.
- 🤖 **AI Academic Chatbot** — Ask questions about academic performance, trends, attendance, and predictions.
- 📈 **Academic Insights** — Generate meaningful insights from student performance data.
- 🧩 **Microservice Architecture** — AI functionality is separated into an independent Python service.
- 🌐 **Full-Stack Web Application** — React frontend connected to a Node.js backend and Python AI service.

---

## 🏗️ System Architecture

GradeGenie follows a three-tier architecture with a dedicated AI microservice:

```text
                    ┌─────────────────────────┐
                    │     React + Vite        │
                    │        Frontend         │
                    │       Vercel            │
                    └────────────┬────────────┘
                                 │
                                 │ REST API
                                 ▼
                    ┌─────────────────────────┐
                    │    Node.js + Express     │
                    │      Backend API        │
                    │         Render           │
                    └───────┬─────────┬───────┘
                            │         │
                    MongoDB │         │ AI API
                            ▼         ▼
                  ┌──────────────┐  ┌──────────────────────┐
                  │   MongoDB    │  │ Python + FastAPI      │
                  │   Database   │  │    AI Microservice    │
                  └──────────────┘  │        Render         │
                                    └──────────┬───────────┘
                                               │
                                               ▼
                                      ┌─────────────────┐
                                      │  Groq / AI Model │
                                      └─────────────────┘
```

### Architecture Components

| Component | Technology | Purpose |
|---|---|---|
| Frontend | React, Vite, Tailwind CSS | User interface and dashboard |
| Backend | Node.js, Express.js | REST API and application logic |
| Database | MongoDB | Student and application data |
| AI Service | Python, FastAPI | Prediction and AI processing |
| AI Integration | Groq API | AI-powered chatbot responses |
| Deployment | Vercel + Render | Cloud deployment |

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- JavaScript
- Framer Motion
- Lucide React

### Backend
- Node.js
- Express.js
- Axios
- MongoDB
- Mongoose
- CORS
- dotenv

### AI / Machine Learning
- Python
- FastAPI
- Pydantic
- scikit-learn
- LangChain
- Groq API

### Deployment
- **Frontend:** Vercel
- **Backend:** Render
- **AI Microservice:** Render
- **Database:** MongoDB Atlas

---

## 📂 Project Structure

```text
GradeGenie/
│
├── client/                 # React + Vite frontend
│   ├── src/
│   └── package.json
│
├── server/                 # Node.js + Express backend
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── models/
│   │   ├── config/
│   │   └── middlewares/
│   ├── server.js
│   └── package.json
│
├── ai-service/             # Python FastAPI AI service
│   ├── app/
│   │   └── api/
│   ├── main.py
│   └── requirements.txt
│
└── README.md
```

---

## 🔄 How GradeGenie Works

1. A user interacts with the GradeGenie frontend.
2. The React frontend sends requests to the Node.js backend through REST APIs.
3. The backend handles application logic and communicates with MongoDB.
4. Prediction requests are forwarded to the Python FastAPI AI service.
5. The AI service processes academic inputs such as attendance and marks.
6. The prediction service returns the predicted score, risk level, and confidence.
7. For chatbot queries, the AI service communicates with the Groq API and returns an AI-generated response.
8. The result is displayed to the user through the React interface.

---

## 🤖 AI Prediction

GradeGenie currently provides an academic prediction endpoint that accepts:

```json
{
  "attendance": 75,
  "marks": 60
}
```

The prediction service returns information such as:

```json
{
  "predictedScore": 65,
  "riskLevel": "Safe",
  "confidence": 0.85
}
```

The system can classify academic risk based on attendance and generate a predicted performance score.

---

## 💬 AI Academic Chatbot

GradeGenie includes an AI-powered academic assistant that allows users to ask questions related to:

- Student performance
- Attendance patterns
- Academic trends
- Risk identification
- Performance predictions
- General academic analysis

Example:

```text
User:
Who is at highest risk of failing this semester?

GradeGenie:
Provides an AI-generated response based on the available academic information.
```

The chatbot uses the Node.js backend as an API gateway and the Python FastAPI service for AI processing.

---

## 🌐 Live Demo

### 🚀 GradeGenie

**Live Application:**  
https://grade-genie-theta.vercel.app

The frontend is deployed using Vercel, while the backend and AI services are deployed independently using Render.

---

## ⚙️ Local Development Setup

### Prerequisites

Make sure you have the following installed:

- Node.js **18+**
- Python **3.9+**
- MongoDB / MongoDB Atlas
- Git
- A Groq API key

---

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Vanshikabarde/GradeGenie.git
cd GradeGenie
```

---

### 2️⃣ Start the AI Microservice

Navigate to the AI service:

```bash
cd ai-service
```

Create and activate a virtual environment.

#### Windows

```bash
python -m venv venv
.\venv\Scripts\activate
```

#### macOS / Linux

```bash
python3 -m venv venv
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI service:

```bash
python main.py
```

The AI service runs locally on:

```text
http://localhost:8000
```

---

### 3️⃣ Start the Backend

Open a new terminal:

```bash
cd server
npm install
npm start
```

The backend runs locally on:

```text
http://localhost:5000
```

---

### 4️⃣ Start the Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

The frontend runs locally on:

```text
http://localhost:5173
```

---

## 🔐 Environment Variables

Create the required `.env` files before running the application.

### Backend — `server/.env`

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
AI_SERVICE_URL=http://localhost:8000
```

For production, `AI_SERVICE_URL` should point to the deployed AI service:

```env
AI_SERVICE_URL=https://gradegenie-ai.onrender.com
```

### AI Service — `ai-service/.env`

```env
GROQ_API_KEY=your_groq_api_key
PORT=8000
```

> ⚠️ **Never commit `.env` files, API keys, database passwords, or other secrets to GitHub.**

Add them to `.gitignore`:

```text
.env
venv/
node_modules/
__pycache__/
```

---

## 🔗 API Endpoints

### Backend

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/chat` | Send a query to the AI chatbot |
| POST | `/api/predict` | Request student performance prediction |
| `/api/students` | Student-related operations |
| `/api/upload` | Upload academic data |
| `/api/insights` | Academic insights |

### AI Service

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/predict` | Generate performance prediction |
| POST | `/api/chat` | Generate AI chatbot response |
| GET | `/` | Check AI service status |

---

## ☁️ Deployment

GradeGenie uses separate deployments for each major component:

```text
Frontend     → Vercel
Backend      → Render
AI Service   → Render
Database     → MongoDB Atlas
```

### Frontend

The React/Vite frontend is deployed from the `client` directory using Vercel.

### Backend

The Node.js/Express backend is deployed from the `server` directory using Render.

### AI Service

The Python/FastAPI microservice is deployed from the `ai-service` directory using Render.

---

## 🔒 Security Considerations

GradeGenie uses a separated backend and AI-service architecture to avoid exposing AI API credentials directly to the frontend.

Important security practices include:

- Keep API keys in environment variables.
- Never expose `GROQ_API_KEY` in frontend code.
- Never commit `.env` files to GitHub.
- Use HTTPS for production API communication.
- Configure CORS appropriately for production.
- Validate incoming API requests.
- Protect sensitive database credentials.

---

## 🎯 Future Enhancements

Planned improvements can include:

- 📊 Advanced student analytics dashboard
- 📈 Historical performance trend visualization
- 🧠 Improved ML-based performance prediction
- 👥 Student-wise risk dashboards
- 📚 Personalized study recommendations
- 🔔 Early-warning notifications for at-risk students
- 📑 Automated academic reports
- 🔐 Authentication and role-based access control
- 📱 Mobile application support

---

## 👩‍💻 Project

**GradeGenie — Smart Student Performance Analyzer**

Built as a full-stack AI-powered academic intelligence platform combining modern web technologies, backend APIs, databases, and AI services.

### Repository

https://github.com/Vanshikabarde/GradeGenie

### Live Demo

https://grade-genie-theta.vercel.app
