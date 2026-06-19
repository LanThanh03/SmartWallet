import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ViewContext } from '../../App';
import TopUpMobile from './TopUpMobile';
import TopUpDesktop from './TopUpDesktop';
import ConfirmPaymentMobile from './ConfirmPaymentMobile';
import OTPVerificationMobile from './OTPVerificationMobile';
import SuccessPage from './Success';

const TopUp = () => {
  const { forceMobile } = useContext(ViewContext);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024 || forceMobile);
  const [step, setStep] = useState('INPUT');
  const [direction, setDirection] = useState(1);
  const [transactionData, setTransactionData] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('debug') === 'success') {
      setTransactionData({
        targetName: "Test Pocket",
        sourceName: "Admin Debug",
        amount: 999999999,
        transactionId: "DEBUG-MODE-ENABLED",
        timestamp: new Date().toLocaleString('vi-VN')
      });
      setStep('SUCCESS');
    }
  }, [location]);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024 || forceMobile);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [forceMobile]);

  const handleProceedToConfirm = (data) => {
    setTransactionData(data);
    setDirection(1);
    setStep('CONFIRM');
  };

  const handleRequestOTP = () => {
    setStep('OTP');
  };

  const handleBackToInput = () => {
    setDirection(-1);
    setStep('INPUT');
  };

  const handleBackToConfirm = () => {
    setStep('CONFIRM');
  };

  const handleFinalVerify = async (otpCode) => {
    const { fundingSource, targetId, sourceId, amount } = transactionData;
    try {
      let response;
      if (fundingSource === 'external') {
        response = await fetch(`http://localhost:8000/api/admin/topup/${targetId}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ amount })
        });
      } else {
        response = await fetch(`http://localhost:8000/api/pockets/transfer`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ source_id: sourceId, target_id: targetId, amount: amount })
        });
      }

      if (response.ok) {
        const finalData = {
          ...transactionData,
          transactionId: "STP" + Math.random().toString(36).substring(2, 9).toUpperCase(),
          timestamp: new Date().toLocaleString('vi-VN')
        };
        setTransactionData(finalData);
        setDirection(1);
        setStep('SUCCESS');
      } else {
        const errorData = await response.json();
        alert("Thất bại: " + errorData.detail);
      }
    } catch (err) {
      alert("Lỗi kết nối hệ thống!");
    }
  };

  // Thầy Mark: Logic phân nhánh hiển thị
  if (!isMobile && !forceMobile) return <TopUpDesktop />;

  const pageVariants = {
    initial: (direction) => ({ x: direction > 0 ? '100%' : '-100%' }),
    animate: { x: 0 },
    exit: (direction) => ({ x: direction > 0 ? '-100%' : '100%' })
  };

  return (
    <div className="relative h-full bg-background-light dark:bg-background-dark font-body text-left">
      <AnimatePresence custom={direction} initial={false}>
        {step === 'INPUT' && (
          <motion.div
            key="input" custom={direction} variants={pageVariants} initial="initial" animate="animate" exit="exit"
            transition={{ type: "tween", ease: "easeInOut", duration: direction > 0 ? 0.2 : 0.1 }}
            className="absolute inset-0 w-full overflow-y-auto no-scrollbar"
          >
            <TopUpMobile onNext={handleProceedToConfirm} savedData={transactionData} />
          </motion.div>
        )}

        {(step === 'CONFIRM' || step === 'OTP') && (
          <motion.div
            key="confirm" custom={direction} variants={pageVariants} initial="initial" animate="animate" exit="exit"
            transition={{ type: "tween", ease: "easeInOut", duration: direction > 0 ? 0.2 : 0.1 }}
            className="absolute inset-0 w-full overflow-y-auto"
          >
            <div className={`w-full h-full transition-all duration-300 ${step === 'OTP' ? 'filter blur-md grayscale-[20%] pointer-events-none' : ''}`}>
              <ConfirmPaymentMobile 
                transactionData={transactionData || {}} 
                onBack={handleBackToInput}
                onConfirm={handleRequestOTP}
              />
            </div>
          </motion.div>
        )}

        {step === 'SUCCESS' && (
          <motion.div
            key="success" custom={direction} variants={pageVariants} initial="initial" animate="animate" exit="exit"
            transition={{ type: "tween", ease: "easeInOut", duration: direction > 0 ? 0.2 : 0.1 }}
            className="absolute inset-0 w-full overflow-y-auto"
          >
            <SuccessPage transactionData={transactionData} />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {step === 'OTP' && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={handleBackToConfirm} />
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} transition={{ duration: 0.15, ease: [0.34, 1.56, 0.64, 1] }} className="relative w-full max-w-sm">
              <OTPVerificationMobile onVerify={handleFinalVerify} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TopUp;
