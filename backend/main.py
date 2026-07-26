from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="AI Procurement Copilot API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

from pydantic import BaseModel
import os
from dotenv import load_dotenv
from database import engine
import models

load_dotenv(override=True)

models.Base.metadata.create_all(bind=engine)

from routers import auth, vendors, documents, contracts, invoices

app.include_router(auth.router)
app.include_router(vendors.router)
app.include_router(documents.router)
app.include_router(contracts.router)
app.include_router(invoices.router)


class ChatRequest(BaseModel):
    query: str

@app.get("/")
def read_root():
    return {"message": "Welcome to the AI Procurement Copilot API"}

@app.get("/health")
def health_check():
    return {"status": "ok"}

@app.post("/chat")
def chat_endpoint(request: ChatRequest):
    import multi_agent
    response_text = multi_agent.handle_query(request.query)
    return {"response": response_text}

