from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

import models, schemas, database, auth_utils

router = APIRouter(
    prefix="/contracts",
    tags=["Contracts"]
)

@router.get("/", response_model=List[schemas.ContractResponse])
def get_contracts(skip: int = 0, limit: int = 100, db: Session = Depends(database.get_db)):
    contracts = db.query(models.Contract).offset(skip).limit(limit).all()
    return contracts

@router.get("/{contract_id}", response_model=schemas.ContractResponse)
def get_contract(contract_id: int, db: Session = Depends(database.get_db)):
    contract = db.query(models.Contract).filter(models.Contract.id == contract_id).first()
    if not contract:
        raise HTTPException(status_code=404, detail="Contract not found")
    return contract

@router.post("/", response_model=schemas.ContractResponse, status_code=status.HTTP_201_CREATED)
def create_contract(contract: schemas.ContractCreate, db: Session = Depends(database.get_db)):
    db_contract = models.Contract(**contract.model_dump())
    db.add(db_contract)
    db.commit()
    db.refresh(db_contract)
    return db_contract
