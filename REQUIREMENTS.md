# SmartWallet - Dự án Ví Điện Tử Cá Nhân

## Tổng quan dự án
Dự án giả lập một hệ thống ví điện tử (Smart Wallet) cho phép người dùng quản lý tài chính cá nhân, phân bổ tiền vào các túi (pockets) và thực hiện thanh toán giả lập thông qua QR Code.

## 1. Yêu cầu cho trang Admin
Quản lý hệ thống và giả lập các tác động từ bên ngoài.
- **Giả lập nạp tiền:** Cho phép Admin nhập mã ví (ví dụ: A001) và số tiền để cộng vào số dư ví chính của User.
- **Quản lý Merchant:**
    - Tạo mới thông tin Merchant (Cửa hàng/Người bán).
    - Sinh mã QR tương ứng cho mỗi Merchant để User có thể quét và thanh toán.

## 2. Yêu cầu cho trang User (Ứng dụng chính)
Giao diện người dùng cuối để quản lý tiền và chi tiêu.
- **Quản lý ví & Pocket:**
    - Hiển thị số dư ví chính.
    - **Tạo Pocket:** Cho phép người dùng chia nhỏ tiền từ ví chính vào các túi (pockets) theo mục đích chi tiêu (du lịch, ăn uống, tiết kiệm...).
    - **Chuyển tiền:** Hỗ trợ chuyển tiền linh hoạt giữa ví chính và các pocket hoặc giữa các pocket với nhau.
- **Tính năng sinh lời:**
    - Tự động tính toán lãi suất 5%/năm trên số dư (có thể áp dụng cho ví chính hoặc pocket tùy cấu hình).
- **Thanh toán:**
    - Quét mã QR từ Merchant (giả lập bằng cách nhập mã hoặc upload ảnh QR) để thực hiện thanh toán trừ tiền trong ví.

## Công nghệ sử dụng
- **Backend:** Python (FastAPI), SQLAlchemy (Database), Uvicorn.
- **Frontend:** React, Tailwind CSS, Vite.
- **Database:** (Dự kiến) SQLite hoặc PostgreSQL.
