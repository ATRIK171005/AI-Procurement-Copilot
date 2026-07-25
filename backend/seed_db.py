import sys
import os

# Add parent directory to path so we can import backend
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from backend.database import engine, Base, SessionLocal
from backend.models import Vendor, Invoice, Contract, PurchaseOrder
from datetime import datetime, timedelta

def init_db():
    print("Creating database tables...")
    Base.metadata.create_all(bind=engine)
    
    db = SessionLocal()
    
    # Check if we already have data
    if db.query(Vendor).first():
        print("Database already seeded!")
        return

    print("Seeding database with mock procurement data...")
    
    # Seed Vendors
    vendor1 = Vendor(name="TechCorp Supply", contact_email="sales@techcorp.com", payment_terms="Net 30")
    vendor2 = Vendor(name="Global Logistics Co.", contact_email="billing@globallogistics.com", payment_terms="Net 60")
    db.add(vendor1)
    db.add(vendor2)
    db.commit()
    
    # Seed Contracts
    contract1 = Contract(vendor_id=vendor1.id, title="Annual IT Hardware Supply", start_date=datetime.now() - timedelta(days=100), end_date=datetime.now() + timedelta(days=265))
    contract2 = Contract(vendor_id=vendor2.id, title="International Shipping Agreement", start_date=datetime.now() - timedelta(days=200), end_date=datetime.now() + timedelta(days=165))
    db.add(contract1)
    db.add(contract2)
    db.commit()

    # Seed Invoices
    inv1 = Invoice(vendor_id=vendor1.id, invoice_number="INV-1029", amount_due=15400.00, due_date=datetime.now() + timedelta(days=15), status="Unpaid")
    inv2 = Invoice(vendor_id=2, invoice_number="INV-2044", amount_due=8900.50, due_date=datetime.now() - timedelta(days=5), status="Overdue")
    db.add(inv1)
    db.add(inv2)
    db.commit()

    print("Database seeded successfully!")
    db.close()

if __name__ == "__main__":
    init_db()
