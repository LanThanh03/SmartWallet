import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Html5Qrcode } from 'html5-qrcode';

const ScanMobile = () => {
  const [error, setError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const navigate = useNavigate();

  // Thầy Mark: Hàm xử lý giải mã chuỗi JSON từ QR
  const processQRCode = (decodedText) => {
    try {
      const data = JSON.parse(decodedText);
      
      // Chốt chặn an toàn: Kiểm tra xem có đúng là mã của Stella Pay không
      if (data.type === 'PAYMENT' && data.merchantId) {
        console.log("Giải mã thành công Merchant:", data);
        // Thầy Mark: Chuyển hướng sang trang thanh toán thật
        navigate('/payment', { state: { merchant: data } }); 
      } else {
        setError('Mã QR không hợp lệ hoặc không thuộc hệ thống Stella Pay.');
      }
    } catch (e) {
      setError('Không thể đọc dữ liệu từ mã QR này.');
    }
  };

  // Thầy Mark: Bắt sự kiện Paste (Cmd+V)
  useEffect(() => {
    const handlePaste = async (event) => {
      const items = event.clipboardData.items;
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf('image') !== -1) {
          const blob = items[i].getAsFile();
          decodeImage(blob);
        }
      }
    };

    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, []);

  // Thầy Mark: Dùng thư viện html5-qrcode để đọc file ảnh
  const decodeImage = (file) => {
    setIsProcessing(true);
    setError('');
    
    const html5QrCode = new Html5Qrcode("reader-hidden");
    html5QrCode.scanFile(file, false)
      .then(decodedText => {
        processQRCode(decodedText);
        setIsProcessing(false);
      })
      .catch(err => {
        setError("Không tìm thấy mã QR trong ảnh vừa dán.");
        setIsProcessing(false);
      });
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) decodeImage(file);
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-body antialiased min-h-screen text-text-light dark:text-text-dark flex flex-col">
      <header className="sticky top-0 z-50 bg-white/90 dark:bg-card-dark/95 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 shadow-sm p-4">
        <div className="flex items-center">
          <Link to="/" className="p-2 -ml-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <span className="material-symbols-outlined text-[24px]">arrow_back</span>
          </Link>
          <h1 className="text-lg font-display font-bold text-center flex-1 pr-8">Virtual Scanner</h1>
        </div>
      </header>

      <main className="flex-1 p-6 flex flex-col items-center justify-center space-y-8">
        <div id="reader-hidden" className="hidden"></div>

        {/* Vùng tương tác tạm thời */}
        <div className={`w-full max-w-sm aspect-square rounded-[3rem] border-4 border-dashed transition-all flex flex-col items-center justify-center p-8 text-center space-y-4 ${isProcessing ? 'border-primary animate-pulse' : 'border-gray-200 dark:border-gray-700'}`}>
          <div className="w-20 h-20 rounded-full bg-primary/10 text-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-4xl">{isProcessing ? 'sync' : 'content_paste'}</span>
          </div>
          <div>
            <h2 className="text-xl font-bold">Paste QR Code</h2>
            <p className="text-sm text-subtext-light mt-2 leading-relaxed">
              Copy an image from Admin Panel and press <span className="font-mono font-bold bg-gray-100 px-1 rounded">Cmd + V</span> here to simulate scanning.
            </p>
          </div>
          
          <div className="w-full pt-4">
            <label className="block w-full bg-white dark:bg-card-dark border border-gray-200 dark:border-gray-700 py-3 rounded-2xl font-bold shadow-sm cursor-pointer hover:bg-gray-50 transition-all">
              <span>Or Upload Image</span>
              <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
            </label>
          </div>
        </div>

        {error && (
          <div className="w-full max-w-sm p-4 bg-red-50 text-red-600 rounded-2xl text-sm font-medium flex items-center gap-3">
            <span className="material-symbols-outlined">error</span>
            {error}
          </div>
        )}

        <p className="text-[10px] text-subtext-light uppercase tracking-widest font-bold">Temporary testing interface</p>
      </main>
    </div>
  );
};

export default ScanMobile;
