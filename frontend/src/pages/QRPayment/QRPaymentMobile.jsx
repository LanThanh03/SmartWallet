import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const QRPaymentMobile = ({ onConfirm }) => {
  const location = useLocation();
  const merchant = location.state?.merchant || { name: "Unknown Merchant", merchantId: "" };

  const [pockets, setPockets] = useState([]);
  const [selectedSourceId, setSelectedSourceId] = useState(null);
  const [amount, setAmount] = useState('');

  // Lấy danh sách ví thật để chọn nguồn tiền
  useEffect(() => {
    fetch('http://localhost:8000/api/pockets')
      .then(res => res.json())
      .then(data => {
        setPockets(data);
        const main = data.find(p => p.is_main);
        if (main) setSelectedSourceId(main.id);
        else if (data.length > 0) setSelectedSourceId(data[0].id);
      });
  }, []);

  const formatNumber = (value) => {
    if (!value) return '';
    const number = value.replace(/[^0-9]/g, '');
    return new Intl.NumberFormat('en-US').format(number);
  };

  const handleAmountChange = (e) => {
    setAmount(formatNumber(e.target.value));
  };

  const currentSource = pockets.find(p => p.id === selectedSourceId);

  const handleProceed = () => {
    if (!amount || amount === '0') {
      alert("Vui lòng nhập số tiền!");
      return;
    }
    onConfirm({
      sourceId: selectedSourceId,
      sourceName: currentSource?.name,
      targetName: merchant.name,
      merchantId: merchant.merchantId,
      amount: parseFloat(amount.replace(/,/g, '')),
      fundingSource: 'internal'
    });
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-body antialiased min-h-screen text-text-light dark:text-text-dark flex flex-col">
      <header className="sticky top-0 z-50 bg-white/90 dark:bg-card-dark/95 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 shadow-sm p-4">
        <div className="flex items-center">
          <Link to="/" className="p-2 -ml-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <span className="material-symbols-outlined text-[24px]">close</span>
          </Link>
          <h1 className="text-lg font-display font-bold text-center flex-1 pr-8">QR Payment</h1>
        </div>
      </header>

      <main className="flex-1 px-6 pt-6 pb-40 space-y-8 overflow-x-hidden">
        
        {/* PHẦN 1: CHỌN NGUỒN TIỀN (Thanh trượt ngang) */}
        <section className="space-y-3">
          <h2 className="text-sm font-bold text-text-light dark:text-text-dark ml-1">Pay with</h2>
          <div className="overflow-x-auto no-scrollbar pb-2 pt-4">
            <div className="flex gap-4">
              {pockets.map(p => (
                <div 
                  key={p.id}
                  onClick={() => setSelectedSourceId(p.id)}
                  className={`snap-start flex-shrink-0 w-40 p-4 rounded-2xl relative transition-all cursor-pointer group ${
                    selectedSourceId === p.id 
                    ? 'bg-primary/5 border-2 border-primary shadow-md' 
                    : 'bg-white dark:bg-card-dark border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-3 ${
                    selectedSourceId === p.id ? 'bg-primary text-white shadow-glow' : 'bg-blue-100 dark:bg-blue-900/30 text-primary'
                  }`}>
                    <span className="material-symbols-outlined text-[20px]">
                      {p.is_main ? 'account_balance_wallet' : (p.category === 'Saving' ? 'savings' : 'shopping_bag')}
                    </span>
                  </div>
                  <h3 className={`text-sm font-bold truncate ${selectedSourceId === p.id ? 'text-primary' : ''}`}>{p.name}</h3>
                  <p className="text-xs text-subtext-light mt-1">{new Intl.NumberFormat('vi-VN').format(p.balance)} đ</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PHẦN 2: TỜ HÓA ĐƠN VÀ NHẬP TIỀN */}
        <section className="space-y-3">
          <h2 className="text-sm font-bold text-text-light dark:text-text-dark ml-1">Payment Details</h2>
          <div className="relative min-h-[340px] flex flex-col items-center">
            <img 
              src="/assets/images/UI_Bill.png" 
              alt="Bill Background" 
              className="absolute inset-0 w-full h-full object-fill z-0 [filter:drop-shadow(0_20px_15px_rgba(0,0,0,0.15))]"
            />
            
            <div className="relative z-10 w-full px-10 pt-10 pb-4 flex flex-col space-y-6">
              {/* Nhập số tiền ngay trên bill - Thầy Mark: Dùng inline-flex để chữ đ chạy theo số */}
              <div className="text-center pb-2 border-b border-dashed border-gray-200 dark:border-gray-800">
                <p className="text-xs font-semibold text-subtext-light mb-1">Enter amount</p>
                <div className="flex items-center justify-center gap-1">
                  <input 
                    className="bg-transparent text-4xl font-display font-black text-primary text-right outline-none placeholder:text-primary/20"
                    placeholder="0"
                    style={{ width: amount ? `${(amount.length * 22) + 20}px` : '60px', minWidth: '60px' }}
                    value={amount}
                    onChange={handleAmountChange}
                    autoFocus
                  />
                  <span className="text-2xl font-display font-bold text-primary">đ</span>
                </div>
              </div>

              <div className="space-y-4 pt-2">
                <div className="flex justify-between items-start">
                  <span className="text-sm text-subtext-light font-medium">To Merchant</span>
                  <span className="text-sm font-bold text-right text-text-light dark:text-white">{merchant.name}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-subtext-light font-medium">Source</span>
                  <span className="text-sm font-bold text-text-light dark:text-white">{currentSource?.name}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-subtext-light font-medium">Fee</span>
                  <span className="text-sm font-bold text-green-600">Free</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <div className="fixed bottom-0 left-0 w-full p-6 bg-white dark:bg-card-dark border-t border-gray-100 dark:border-gray-800 z-40 safe-area-bottom">
        <button 
          onClick={handleProceed}
          className="w-full bg-primary hover:bg-blue-700 text-white font-display font-bold py-4 rounded-2xl shadow-lg shadow-blue-500/30 transition-all transform active:scale-[0.98] text-lg flex items-center justify-center gap-2"
        >
          Confirm Payment
        </button>
      </div>
    </div>
  );
};

export default QRPaymentMobile;
