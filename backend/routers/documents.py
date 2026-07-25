from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from sqlalchemy.orm import Session
from datetime import datetime
import os

import models, database, auth_utils
import rag_engine

router = APIRouter(
    prefix="/documents",
    tags=["Documents"]
)

@router.post("/upload")
async def upload_document(
    vendor_id: int, 
    file: UploadFile = File(...), 
    db: Session = Depends(database.get_db), 
    # current_user: models.User = Depends(auth_utils.get_current_user)
):
    # Dummy mock PDF parsing logic (in reality we would use pdfplumber or PyMuPDF)
    text_content = f"This is a mock contract document for vendor {vendor_id}. Payment terms are Net 30. Penalty for late delivery is 5%. Confidentiality is required."
    
    # Save the contract metadata to DB
    new_contract = models.Contract(
        vendor_id=vendor_id,
        title=file.filename,
        start_date=datetime.utcnow(),
        end_date=datetime.utcnow(),
        file_url=f"/uploads/{file.filename}"
    )
    db.add(new_contract)
    db.commit()
    db.refresh(new_contract)
    
    # Store the text chunks in ChromaDB via the RAG engine
    chunks_stored = rag_engine.process_and_store_document(
        file_name=file.filename,
        text_content=text_content,
        vendor_id=vendor_id,
        document_id=new_contract.id
    )
    
    return {
        "message": f"Successfully uploaded {file.filename}", 
        "contract_id": new_contract.id,
        "chunks_indexed": chunks_stored
    }

@router.get("/")
def get_documents(db: Session = Depends(database.get_db)):
    return db.query(models.Contract).all()
