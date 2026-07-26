# AI Procurement Copilot

![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)
![React](https://img.shields.io/badge/React-Next.js-black?logo=react)
![Python](https://img.shields.io/badge/Python-FastAPI-005571?logo=python)
![LangChain](https://img.shields.io/badge/AI-LangChain-green)
![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?logo=docker)

## 📌 The Problem
Enterprise procurement teams waste countless hours manually reviewing dense vendor contracts, analyzing supplier risk across disjointed ERP systems, and querying historical spend data. This fragmentation leads to missed contract renewals, unmitigated supply chain risks, and inefficient capital allocation.

## 💡 The Solution
**AI Procurement Copilot** is a full-stack, AI-driven enterprise dashboard designed to unify and automate procurement workflows. By leveraging Retrieval-Augmented Generation (RAG) and Agentic AI, it empowers procurement officers to chat directly with their contracts, automatically extract risk metrics, and visualize real-time spend analytics.

### Key Features:
- **Agentic AI Assistant**: Built with **LangChain & LangGraph**, allowing users to query ERP databases (SQL Agents) and unstructured PDFs (RAG) in natural language.
- **Vendor Risk & Spend Analytics**: Dynamic, real-time KPI dashboards visualizing contract cycle times, AI adoption rates, and total managed spend.
- **Automated Report Generation**: One-click generation of comprehensive risk analysis matrices.
- **Enterprise-Grade UI**: A highly responsive, modern "bento-box" architecture built with **Next.js 16** and **TailwindCSS**, featuring dark mode, glassmorphism, and micro-animations.

---

## 🛠️ Architecture & Technologies Used

### Frontend (Client-Side)
- **Framework**: Next.js 16 (App Router)
- **Styling**: TailwindCSS + Custom CSS tokens
- **Components**: Fully responsive, accessible, interactive UI components with dynamic state management.

### Backend (Server-Side)
- **API Framework**: FastAPI (Python)
- **Database**: SQLite (Development) / PostgreSQL (Production ready via SQLAlchemy)
- **Authentication**: JWT-based OAuth2

### AI & Machine Learning
- **Orchestration**: LangChain, LangGraph
- **Vector Store**: ChromaDB (for fast semantic search across vendor contracts)
- **Embeddings**: Sentence-Transformers (PyTorch backbone)
- **Future Integration Roadmap**: TensorFlow (for predictive spend modeling), AWS Bedrock for scalable LLM deployment.

---

## 🚀 How to Run It (Local Development)

This project utilizes a clear separation of concerns with a decoupled frontend and backend.

### 1. Backend Setup (FastAPI + AI Agents)
```bash
# Navigate to the backend directory
cd backend

# Create and activate a virtual environment
python -m venv venv
source venv/bin/activate  # On Windows use: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start the API server
python -m uvicorn main:app --host 127.0.0.1 --port 8000 --reload
```
*The API will be available at `http://127.0.0.1:8000`. You can view the auto-generated Swagger documentation at `http://127.0.0.1:8000/docs`.*

### 2. Frontend Setup (Next.js)
```bash
# Navigate to the frontend directory
cd frontend

# Install Node dependencies
npm install

# Start the development server
npm run dev
```
*The web application will be available at `http://localhost:3000`.*

---

## 🐳 Docker Deployment
For containerized deployment, a `docker-compose.yml` is provided at the root:
```bash
docker-compose up --build
```

---

## 📂 Repository Structure
```text
.
├── backend/               # FastAPI server, AI Agents (LangChain), Database models
│   ├── agents/            # LangGraph multi-agent orchestration
│   ├── rag/               # Vector embedding and retrieval logic
│   ├── sql_agent/         # Natural language to SQL translation
│   └── requirements.txt   # Python dependencies
├── frontend/              # Next.js 16 Application
│   ├── src/app/           # Next.js App Router pages (Dashboard, Reports, Analytics)
│   ├── src/components/    # Reusable React components
│   └── package.json       # Node dependencies
├── docker-compose.yml     # Container orchestration
└── LICENSE                # MIT License
```

---
*Built to demonstrate scalable, AI-native enterprise application development for modern data pipelines.*
