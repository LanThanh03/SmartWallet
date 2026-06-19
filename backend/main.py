from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import datetime
from apscheduler.schedulers.background import BackgroundScheduler

from database import SessionLocal, engine, Base
from models import PocketModel, MerchantModel, TransactionModel
from pydantic import BaseModel
from enum import Enum

# 1. Tạo các bảng trong Database
Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- 2. Hợp đồng dữ liệu (Schemas) ---
class PocketCategory(str, Enum):
    PERSONAL = "Personal"
    SAVING = "Saving"
    SHOPPING = "Shopping"
    BILLS = "Bills"
    TRAVEL = "Travel"
    EDUCATION = "Education"

class PocketCreate(BaseModel):
    name: str
    category: PocketCategory
    limit: Optional[str] = None
    is_earning_enabled: bool = False

class TransactionResponse(BaseModel):
    id: str
    amount: float
    balance_after: float
    pocket_id: str # Thầy Mark: Thêm để UI hiện mã tài khoản
    description: str
    type: str
    created_at: datetime
    class Config:
        from_attributes = True

class PocketResponse(BaseModel):
    id: str
    name: str
    category: str
    limit: str
    balance: float
    is_earning_enabled: bool
    is_main: bool
    is_system: bool
    created_at: datetime
    last_interest_at: datetime
    transactions: List[TransactionResponse] = []
    class Config:
        from_attributes = True

class TopUpRequest(BaseModel):
    amount: float

class TransferRequest(BaseModel):
    source_id: str
    target_id: str
    amount: float

class PaymentRequest(BaseModel):
    source_id: str
    merchant_id: str
    amount: float

class MerchantCreate(BaseModel):
    name: str
    category: str = "General"
    address: Optional[str] = None

class MerchantResponse(BaseModel):
    id: str
    name: str
    category: str
    address: Optional[str]
    created_at: datetime
    class Config:
        from_attributes = True

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# --- 3. TỰ ĐỘNG HÓA (CRONJOB) ---
def scheduled_interest_calculation():
    db = SessionLocal()
    try:
        print(f"[{datetime.now()}] Cronjob: Đang kiểm tra quyết toán lãi...")
        system_fund = db.query(PocketModel).filter(PocketModel.is_system == True).first()
        if not system_fund: return

        pockets = db.query(PocketModel).filter(
            PocketModel.is_earning_enabled == True, 
            PocketModel.is_system == False
        ).all()
        
        for pocket in pockets:
            today = datetime.now()
            days_diff = (today - pocket.last_interest_at).days
            calc_days = days_diff if days_diff >= 1 else 1
            interest = pocket.balance * (0.05 / 365) * calc_days
            pocket.accrued_interest += interest
            
            if pocket.accrued_interest >= 1.0:
                payout = int(pocket.accrued_interest)
                if system_fund.balance >= payout:
                    system_fund.balance -= payout
                    pocket.balance += payout
                    pocket.accrued_interest -= payout
                    db.add(TransactionModel(
                        pocket_id=pocket.id, amount=float(payout),
                        balance_after=pocket.balance,
                        description="Lãi tự động (Cronjob)", type="INTEREST"
                    ))
            pocket.last_interest_at = today
        db.commit()
    except Exception as e:
        print(f"Lỗi Cronjob: {e}")
    finally:
        db.close()

scheduler = BackgroundScheduler()
scheduler.add_job(scheduled_interest_calculation, 'cron', hour=0, minute=1)
scheduler.start()

# --- 4. TỰ ĐỘNG TẠO DỮ LIỆU MẪU ---
@app.on_event("startup")
async def startup_event():
    db = SessionLocal()
    try:
        if not db.query(PocketModel).filter(PocketModel.is_main == True).first():
            db.add(PocketModel(name="Main Wallet", category="Personal", balance=0.0, is_main=True, is_system=False))
        if not db.query(PocketModel).filter(PocketModel.is_system == True).first():
            db.add(PocketModel(name="Reserve Fund", category="System", balance=10000000000.0, is_main=False, is_system=True))
        db.commit()
    finally:
        db.close()

# --- 5. API NGHIỆP VỤ ---

@app.get("/api/pockets", response_model=List[PocketResponse])
async def get_pockets(db: Session = Depends(get_db)):
    return db.query(PocketModel).all()

@app.get("/api/pockets/{pocket_id}", response_model=PocketResponse)
async def get_pocket_detail(pocket_id: str, db: Session = Depends(get_db)):
    pocket = db.query(PocketModel).filter(PocketModel.id == pocket_id).first()
    if not pocket: raise HTTPException(status_code=404, detail="Not found")
    return pocket

@app.post("/api/admin/calculate-interest")
async def calculate_daily_interest(db: Session = Depends(get_db)):
    system_fund = db.query(PocketModel).filter(PocketModel.is_system == True).first()
    if not system_fund: raise HTTPException(status_code=500, detail="No Reserve Fund")

    pockets = db.query(PocketModel).filter(PocketModel.is_earning_enabled == True, PocketModel.is_system == False).all()
    today = datetime.now()
    total_paid = 0
    for pocket in pockets:
        days = (today - pocket.last_interest_at).days
        calc_days = days if days >= 1 else 1
        interest = pocket.balance * (0.05 / 365) * calc_days
        pocket.accrued_interest += interest
        if pocket.accrued_interest >= 1.0:
            payout = int(pocket.accrued_interest)
            if system_fund.balance >= payout:
                system_fund.balance -= payout
                pocket.balance += payout
                pocket.accrued_interest -= payout
                db.add(TransactionModel(pocket_id=pocket.id, amount=float(payout), balance_after=pocket.balance, description="Lãi dồn tích", type="INTEREST"))
                total_paid += payout
        pocket.last_interest_at = today
    db.commit()
    return {"message": "Success", "total_paid": total_paid}

@app.post("/api/pockets", response_model=PocketResponse)
async def create_pocket(data: PocketCreate, db: Session = Depends(get_db)):
    new_pocket = PocketModel(name=data.name, category=data.category, limit=data.limit or "0", is_earning_enabled=data.is_earning_enabled, is_main=False, is_system=False)
    db.add(new_pocket)
    db.commit()
    db.refresh(new_pocket)
    return new_pocket

@app.get("/api/merchants", response_model=List[MerchantResponse])
async def get_merchants(db: Session = Depends(get_db)):
    return db.query(MerchantModel).all()

@app.post("/api/admin/topup/{pocket_id}", response_model=PocketResponse)
async def admin_topup(pocket_id: str, data: TopUpRequest, db: Session = Depends(get_db)):
    pocket = db.query(PocketModel).filter(PocketModel.id == pocket_id).first()
    system_fund = db.query(PocketModel).filter(PocketModel.is_system == True).first()
    if not pocket or not system_fund: raise HTTPException(status_code=404, detail="Not found")
    pocket.balance += data.amount
    system_fund.balance += data.amount
    db.add(TransactionModel(pocket_id=pocket.id, amount=data.amount, balance_after=pocket.balance, description="Nạp tiền", type="TOPUP"))
    db.commit()
    db.refresh(pocket)
    return pocket

@app.post("/api/pockets/transfer")
async def transfer_money(data: TransferRequest, db: Session = Depends(get_db)):
    source = db.query(PocketModel).filter(PocketModel.id == data.source_id).first()
    target = db.query(PocketModel).filter(PocketModel.id == data.target_id).first()
    if not source or not target or source.balance < data.amount: raise HTTPException(status_code=400, detail="Invalid transfer")
    source.balance -= data.amount
    target.balance += data.amount
    db.add(TransactionModel(pocket_id=source.id, amount=-data.amount, balance_after=source.balance, description=f"Chuyển đến {target.name}", type="TRANSFER"))
    db.add(TransactionModel(pocket_id=target.id, amount=data.amount, balance_after=target.balance, description=f"Nhận từ {source.name}", type="TRANSFER"))
    db.commit()
    return {"message": "Success"}

@app.post("/api/pockets/pay")
async def pay_merchant(data: PaymentRequest, db: Session = Depends(get_db)):
    source = db.query(PocketModel).filter(PocketModel.id == data.source_id).first()
    merchant = db.query(MerchantModel).filter(MerchantModel.id == data.merchant_id).first()
    if not source or not merchant or source.balance < data.amount: raise HTTPException(status_code=400, detail="Payment failed")
    source.balance -= data.amount
    db.add(TransactionModel(pocket_id=source.id, amount=-data.amount, balance_after=source.balance, description=f"Thanh toán {merchant.name}", type="PAYMENT"))
    db.commit()
    return {"message": "Success"}
