import React from 'react';
import { Link } from 'react-router-dom';

const PaymentSuccessDesktop = () => {
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-display font-bold mb-4">Payment Success (Desktop)</h1>
        <p className="text-subtext-light mb-8">Giao diện Desktop đang được phát triển...</p>
        <Link to="/" className="text-primary hover:underline">Quay lại Dashboard</Link>
      </div>
    </div>
  );
};

export default PaymentSuccessDesktop;
