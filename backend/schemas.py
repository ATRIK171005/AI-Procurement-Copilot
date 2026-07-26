from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    name: str
    company: Optional[str] = None
    department: Optional[str] = None
    role: Optional[str] = "Employee"

class UserResponse(BaseModel):
    id: int
    email: EmailStr
    name: str
    company: Optional[str] = None
    department: Optional[str] = None
    role: str
    created_at: datetime

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

class VendorBase(BaseModel):
    name: str
    contact_email: Optional[EmailStr] = None
    payment_terms: Optional[str] = None
    is_active: Optional[bool] = True

class VendorCreate(VendorBase):
    pass

class VendorResponse(VendorBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True

class ContractBase(BaseModel):
    vendor_id: int
    title: str
    start_date: Optional[datetime] = None
    end_date: Optional[datetime] = None
    file_url: Optional[str] = None

class ContractCreate(ContractBase):
    pass

class ContractResponse(ContractBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True

class InvoiceBase(BaseModel):
    vendor_id: int
    po_id: Optional[int] = None
    invoice_number: str
    amount_due: float
    due_date: Optional[datetime] = None
    status: Optional[str] = "Unpaid"

class InvoiceCreate(InvoiceBase):
    pass

class InvoiceResponse(InvoiceBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True
