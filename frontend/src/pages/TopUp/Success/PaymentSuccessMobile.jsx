import React from 'react';
import { useNavigate } from 'react-router-dom';

const PaymentSuccessMobile = ({ transactionData }) => {
  const { targetName, sourceName, amount, transactionId, timestamp, mode } = transactionData;
  const navigate = useNavigate();

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('vi-VN').format(val);
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-body antialiased min-h-0 text-text-light dark:text-text-dark flex flex-col items-center p-6 pb-32 overflow-x-hidden text-left">
      
      <style>
        {`
          @keyframes drawCheck {
            to { stroke-dashoffset: 0; }
          }
          @keyframes popIn {
            0% { transform: scale(0); opacity: 0; }
            80% { transform: scale(1.2); opacity: 1; }
            100% { transform: scale(1); opacity: 1; }
          }
          @keyframes confettiFly {
            0% { transform: translate(0, 0) scale(1) rotate(0deg); opacity: 1; }
            100% { transform: translate(var(--x), var(--y)) scale(0) rotate(360deg); opacity: 0; }
          }
          @keyframes shimmer {
            0% { transform: translateX(-150%) skewX(-20deg); }
            100% { transform: translateX(150%) skewX(-20deg); }
          }
          .animate-check {
            stroke-dasharray: 100;
            stroke-dashoffset: 100;
            animation: drawCheck 0.6s ease-out 0.5s forwards;
          }
          .animate-pop {
            animation: popIn 0.5s cubic-bezier(0.26, 0.53, 0.74, 1.48) forwards;
          }
          .confetti {
            position: absolute;
            width: 8px;
            height: 8px;
            border-radius: 2px;
            animation: confettiFly 1.2s ease-out 0.8s forwards;
            opacity: 0;
          }
          .shimmer-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(
              to right,
              transparent 0%,
              rgba(255, 255, 255, 0) 30%,
              rgba(255, 255, 255, 0.4) 50%,
              rgba(255, 255, 255, 0) 70%,
              transparent 100%
            );
            animation: shimmer 2s infinite;
            pointer-events: none;
            z-index: 5;
          }
        `}
      </style>

      {/* Title & Icon */}
      <div className="mt-24 flex flex-col items-center relative z-20 text-left">
        <h1 className="text-2xl font-display font-bold mb-6 text-gray-800 dark:text-white text-center">
          {mode === 'WITHDRAW' ? 'Withdrawal Successful' : 'Transaction Successful'}
        </h1>
        
        <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center shadow-lg shadow-green-500/30 border-4 border-background-light dark:border-background-dark animate-pop opacity-0 relative text-left text-left">
          <svg className="w-12 h-12 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" className="animate-check" />
          </svg>

          {[...Array(12)].map((_, i) => (
            <div 
              key={i} 
              className="confetti"
              style={{
                '--x': `${(Math.random() - 0.5) * 250}px`,
                '--y': `${(Math.random() - 0.5) * 250}px`,
                backgroundColor: ['#FFD700', '#FF4500', '#00CED1', '#32CD32', '#FF69B4'][i % 5],
                left: '45%',
                top: '45%'
              }}
            />
          ))}
        </div>
      </div>

      {/* TỜ HÓA ĐƠN HOÀN TẤT */}
      <div className="relative w-full max-w-sm min-h-[380px] flex flex-col items-center animate-in slide-in-from-bottom duration-700 -mt-6 z-10 text-left">
        
        <div className="absolute inset-0 overflow-hidden rounded-[2.5rem] pointer-events-none z-20 text-left">
          <div className="shimmer-overlay"></div>
        </div>

        <img 
          src="/assets/images/UI_Bill.png" 
          alt="Bill Background" 
          className="absolute inset-0 w-full h-full object-fill z-0 [filter:drop-shadow(0_20px_15px_rgba(0,0,0,0.15))]"
        />
        
        <div className="relative z-10 w-full px-10 pt-6 pb-4 flex flex-col h-full text-left">
          <div className="text-center pb-2 border-b border-dashed border-gray-200 dark:border-gray-800 mb-8 mt-0 text-center">
            <h2 className="text-4xl font-display font-black text-primary pt-4 text-center">
              {formatCurrency(amount)} <span className="text-xl font-normal opacity-50">đ</span>
            </h2>
          </div>

          <div className="space-y-5 flex-1 pt-2 text-left">
            <div className="flex justify-between items-start text-left">
              <span className="text-sm text-subtext-light font-medium text-left">Service</span>
              <span className="text-sm font-bold text-right text-text-light dark:text-white text-left text-left">
                {mode === 'WITHDRAW' ? 'Withdrawal' : 'Top up to Wallet'}
              </span>
            </div>
            <div className="flex justify-between items-center text-left">
              <span className="text-sm text-subtext-light font-medium text-left">{mode === 'WITHDRAW' ? 'Recipient' : 'To Pocket'}</span>
              <span className="text-sm font-bold text-text-light dark:text-white text-left">{targetName}</span>
            </div>
            <div className="flex justify-between items-center text-left">
              <span className="text-sm text-subtext-light font-medium text-left">Source</span>
              <span className="text-sm font-bold text-text-light dark:text-white text-left">{sourceName}</span>
            </div>
            <div className="flex justify-between items-center text-left">
              <span className="text-sm text-subtext-light font-medium text-left text-left">Transaction ID</span>
              <span className="text-sm font-bold text-text-light dark:text-white uppercase text-[11px] font-mono text-left">{transactionId}</span>
            </div>
            <div className="flex justify-between items-center text-left">
              <span className="text-sm text-subtext-light font-medium text-left">Time</span>
              <span className="text-sm font-bold text-text-light dark:text-white text-left">{timestamp}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 w-full p-6 bg-gradient-to-t from-background-light via-background-light to-transparent dark:from-background-dark dark:via-background-dark z-40 text-left">
        <button 
          onClick={() => navigate('/')}
          className="w-full max-w-sm mx-auto block bg-white dark:bg-card-dark hover:bg-gray-50 text-gray-800 dark:text-white font-display font-bold py-4 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-lg transition-all active:scale-[0.98] text-left"
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
};

export default PaymentSuccessMobile;
