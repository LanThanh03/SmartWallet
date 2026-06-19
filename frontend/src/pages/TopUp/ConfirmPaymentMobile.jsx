import React from 'react';

const ConfirmPaymentMobile = ({ transactionData, onBack, onConfirm }) => {
  const { targetName, sourceName, amount, mode } = transactionData;

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('vi-VN').format(val);
  };

  return (
    /* THẦY MARK: KIẾN TRÚC FLEXBOX CỐ ĐỊNH CHIỀU CAO */
    <div className="h-full flex flex-col bg-background-light dark:bg-background-dark font-body antialiased text-left">
      {/* Header Cố định */}
      <header className="shrink-0 bg-white/90 dark:bg-card-dark/95 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 shadow-sm">
        <div className="px-6 py-4 flex items-center justify-between">
          <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <span className="material-symbols-outlined text-[24px]">arrow_back</span>
          </button>
          <h1 className="text-lg font-display font-bold text-center flex-1">Confirmation</h1>
          <div className="w-10"></div>
        </div>
      </header>

      {/* Ruột có thể cuộn (nếu Bill quá dài) */}
      <main className="flex-1 overflow-y-auto no-scrollbar px-6 pt-8 pb-10 space-y-6 text-left">
        <div className="relative min-h-[340px] flex flex-col items-center">
          <img src="/assets/images/UI_Bill.png" alt="Bill" className="absolute inset-0 w-full h-full object-fill z-0 [filter:drop-shadow(0_20px_15px_rgba(0,0,0,0.10))]" />
          <div className="relative z-10 w-full px-10 pt-10 pb-4 flex flex-col space-y-6">
            <div className="text-center pb-4 border-b border-dashed border-gray-200 dark:border-gray-800">
              <p className="text-xs font-semibold text-subtext-light mb-1 text-center">Total amount</p>
              <h2 className="text-4xl font-display font-black text-primary text-center">
                {formatCurrency(amount)} <span className="text-xl font-normal opacity-50">đ</span>
              </h2>
            </div>
            <div className="space-y-4 pt-2 text-left">
              <div className="flex justify-between items-start"><span className="text-sm text-subtext-light font-medium">Service</span><span className="text-sm font-bold text-right">{mode === 'WITHDRAW' ? 'Withdrawal' : 'Top up to Wallet'}</span></div>
              <div className="flex justify-between items-center"><span className="text-sm text-subtext-light font-medium">{mode === 'WITHDRAW' ? 'Recipient' : 'To Pocket'}</span><span className="text-sm font-bold">{targetName}</span></div>
              <div className="flex justify-between items-center"><span className="text-sm text-subtext-light font-medium">Source</span><span className="text-sm font-bold">{sourceName}</span></div>
              <div className="flex justify-between items-center"><span className="text-sm text-subtext-light font-medium">Fee</span><span className="text-sm font-bold text-green-600">Free</span></div>
            </div>
          </div>
        </div>

        <section className="bg-blue-50/50 dark:bg-blue-900/10 rounded-2xl p-4 border border-blue-100 dark:border-blue-900/30 flex items-start gap-4 text-left">
          <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/50 text-primary flex items-center justify-center shrink-0"><span className="material-symbols-outlined text-[20px]">verified_user</span></div>
          <div className="flex-1"><p className="text-[11px] text-subtext-light leading-relaxed">Protected by 256-bit encryption for your security.</p></div>
        </section>
      </main>

      {/* Footer Cố định chứa nút Confirm */}
      <footer className="shrink-0 bg-white dark:bg-card-dark border-t border-gray-100 dark:border-gray-800 p-6 pb-8 shadow-[0_-5px_20px_-5px_rgba(0,0,0,0.05)] text-left">
        <div className="flex justify-between items-end mb-4 px-1 text-left">
          <span className="text-sm text-subtext-light font-medium">Total amount</span>
          <span className="text-xl font-display font-bold text-text-light">{formatCurrency(amount)} <span className="text-gray-400 text-lg">đ</span></span>
        </div>
        <button onClick={onConfirm} className="w-full bg-primary hover:bg-blue-700 text-white font-display font-bold py-4 rounded-xl shadow-lg shadow-blue-500/30 transition-all transform active:scale-[0.98] text-lg flex items-center justify-center gap-2 text-left text-left"><span className="material-symbols-outlined">lock</span> Confirm Payment</button>
      </footer>
    </div>
  );
};

export default ConfirmPaymentMobile;
