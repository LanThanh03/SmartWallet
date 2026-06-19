from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

# 1. Địa chỉ của Database. 
# Với SQLite, nó chỉ là một cái file tên là "smart_wallet.db" nằm ngay trong folder backend.
SQLALCHEMY_DATABASE_URL = "sqlite:///./smart_wallet.db"

# 2. Tạo "Cỗ máy" thực thi (Engine)
# Với SQLite, mình cần thêm tham số "check_same_thread" để hỗ trợ FastAPI chạy nhanh hơn.
engine = create_engine(
    SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False}
)

# 3. Tạo "Người giữ chìa khóa" (SessionLocal)
# Mỗi khi có yêu cầu gọi tới API, người này sẽ mở kho, lấy/cất dữ liệu rồi đóng lại.
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# 4. Tạo "Bản vẽ gốc" (Base)
# Tất cả các bảng (Table) sau này sẽ được vẽ dựa trên cái khung này.
Base = declarative_base()
