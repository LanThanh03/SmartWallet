import React, { useState, useEffect, useContext } from 'react';
import { ViewContext } from '../../../App'; // Thầy Mark: Nhập tín hiệu giả lập
import PaymentSuccessMobile from './PaymentSuccessMobile';
import PaymentSuccessDesktop from './PaymentSuccessDesktop';

const SuccessPage = ({ transactionData }) => {
  const { forceMobile } = useContext(ViewContext);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024 || forceMobile);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024 || forceMobile);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [forceMobile]);

  if (forceMobile) return <PaymentSuccessMobile transactionData={transactionData} />;

  return isMobile ? (
    <PaymentSuccessMobile transactionData={transactionData} />
  ) : (
    <PaymentSuccessDesktop transactionData={transactionData} />
  );
};

export default SuccessPage;
