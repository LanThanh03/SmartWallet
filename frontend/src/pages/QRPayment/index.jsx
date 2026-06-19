import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import QRPaymentMobile from './QRPaymentMobile';
import QRPaymentDesktop from './QRPaymentDesktop';
import OTPVerificationMobile from '../TopUp/OTPVerificationMobile';
import SuccessPage from '../TopUp/Success';

const QRPayment = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);
  const [step, setStep] = useState('INPUT'); // INPUT, OTP, SUCCESS
  const [transactionData, setTransactionData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleProceedToOTP = (data) => {
    setTransactionData(data);
    setStep('OTP');
  };

  const handleBackToInput = () => {
    setStep('INPUT');
  };

  const handleFinalVerify = async (otpCode) => {
    const { sourceId, merchantId, amount } = transactionData;

    try {
      // Thầy Mark: Gọi đúng API Payment dành riêng cho QR
      const response = await fetch(`http://localhost:8000/api/pockets/pay`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source_id: sourceId,
          merchant_id: merchantId,
          amount: amount
        })
      });

      if (response.ok) {
        const finalData = {
          ...transactionData,
          transactionId: "PAY" + Math.random().toString(36).substring(2, 9).toUpperCase(),
          timestamp: new Date().toLocaleString('vi-VN')
        };
        setTransactionData(finalData);
        setStep('SUCCESS');
      } else {
        const errorData = await response.json();
        alert("Thất bại: " + errorData.detail);
      }
    } catch (err) {
      alert("Lỗi hệ thống!");
    }
  };

  if (!isMobile) return <QRPaymentDesktop />;

  if (step === 'SUCCESS') {
    return <SuccessPage transactionData={transactionData} />;
  }

  return (
    <div className="relative min-h-screen">
      <div className={`${step === 'OTP' ? 'filter blur-[2px] opacity-40 pointer-events-none' : ''}`}>
        <QRPaymentMobile onConfirm={handleProceedToOTP} />
      </div>

      {step === 'OTP' && (
        <OTPVerificationMobile 
          onBack={handleBackToInput}
          onVerify={handleFinalVerify}
        />
      )}
    </div>
  );
};

export default QRPayment;
