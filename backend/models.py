from sqlalchemy import Column, String, Float, DateTime, Boolean, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime
import uuid
from database import Base

class PocketModel(Base):
    __tablename__ = "pockets" 

    id = Column(String, primary_key=True, index=True, default=lambda: str(uuid.uuid4()))
    name = Column(String, nullable=False)
    category = Column(String, nullable=False)
    limit = Column(String, default="0")
    balance = Column(Float, default=0.0)
    is_earning_enabled = Column(Boolean, default=False)
    is_main = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.now)
    # Thầy Mark: Lưu vết ngày cuối cùng tính lãi
    last_interest_at = Column(DateTime, default=datetime.now)
    # Thầy Mark: Thùng chứa lãi lẻ dồn tích (ví dụ: 0.45đ)
    accrued_interest = Column(Float, default=0.0)
    # Thầy Mark: Đánh dấu ví hệ thống (Ví Tổng)
    is_system = Column(Boolean, default=False)
    
    # Thầy Mark: Đây là "Cổng kết nối" để từ Ví xem được các giao dịch
    transactions = relationship("TransactionModel", back_populates="pocket")

class MerchantModel(Base):
    __tablename__ = "merchants"
    id = Column(String, primary_key=True, index=True, default=lambda: str(uuid.uuid4()))
    name = Column(String, nullable=False)
    category = Column(String, default="General")
    address = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.now)

# Thầy Mark: Đây là "Sổ cái" lưu vết tiền ra/vào
class TransactionModel(Base):
    __tablename__ = "transactions"

    id = Column(String, primary_key=True, index=True, default=lambda: str(uuid.uuid4()))
    # Sợi dây xích nối với bảng Pockets
    pocket_id = Column(String, ForeignKey("pockets.id")) 
    amount = Column(Float, nullable=False)
    # Thầy Mark: Số dư sau giao dịch để làm tab Biến động số dư
    balance_after = Column(Float, default=0.0)
    description = Column(String)
    type = Column(String) # TOPUP, TRANSFER, PAYMENT, INTEREST
    created_at = Column(DateTime, default=datetime.now)

    # Thầy Mark: Đây là "Cổng kết nối" để từ 1 giao dịch xem được nó của ví nào
    pocket = relationship("PocketModel", back_populates="transactions")
