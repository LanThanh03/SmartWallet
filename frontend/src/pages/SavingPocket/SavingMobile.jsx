import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';

const SavingPocket = () => {
  const [pocket, setPocket] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://localhost:8000/api/pockets/${id}`)
      .then(res => {
        if (!res.ok) throw new Error("Không tìm thấy túi này");
        return res.json();
      })
      .then(data => setPocket(data))
      .catch(err => console.error("Lỗi:", err));
  }, [id]);

  if (!pocket) {
    return (
      <div className="min-h-screen bg-background-light dark:bg-background-dark flex items-center justify-center">
        <div className="text-primary font-bold animate-pulse">Loading pocket data...</div>
      </div>
    );
  }

  const formatCurrency = (val) => new Intl.NumberFormat('vi-VN').format(val);

  return (
    <div className="bg-background-light dark:bg-background-dark font-body antialiased transition-colors duration-200 min-h-0 text-text-light dark:text-text-dark flex flex-col w-full text-left">
      <header className="sticky top-0 z-50 bg-white/90 dark:bg-card-dark/95 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 shadow-sm w-full">
        <div className="px-5 py-4 flex items-center justify-between w-full">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <span className="material-symbols-outlined text-[24px]">arrow_back</span>
          </button>
          <h1 className="text-lg font-display font-bold text-center flex-1">{pocket.name}</h1>
          <button className="p-2 -mr-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <span className="material-symbols-outlined text-[24px]">more_vert</span>
          </button>
        </div>
      </header>

      <main className="pt-6 pb-12 w-full max-w-2xl mx-auto flex-1 overflow-y-auto no-scrollbar text-left">
        <section className="px-5 mb-8 w-full">
          <div className="relative w-full rounded-3xl overflow-hidden bg-white dark:bg-card-dark border border-gray-100 dark:border-gray-800 shadow-soft">
            <div className="absolute top-0 right-0 w-40 h-40 bg-blue-100/50 dark:bg-blue-900/10 rounded-bl-full"></div>
            <div className="relative z-10 flex flex-col p-6 w-full">
              <div className="flex items-start justify-between mb-2 w-full text-left">
                <div className="flex items-center gap-3">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-primary">
                    <span className="material-symbols-outlined text-xl">savings</span>
                  </div>
                  <h2 className="text-xs font-bold text-subtext-light dark:text-subtext-dark uppercase tracking-widest text-left">Total Balance</h2>
                </div>
              </div>
              <div className="flex items-baseline gap-1 mt-2 mb-6 w-full overflow-hidden text-left">
                <span className="text-4xl font-display font-bold text-gray-900 dark:text-white tracking-tight truncate">{formatCurrency(pocket.balance)}</span>
                <span className="text-2xl font-display font-bold text-gray-500 dark:text-gray-400 flex-shrink-0">đ</span>
              </div>
              {pocket.is_earning_enabled && (
                <div className="grid grid-cols-2 gap-4 border-t border-gray-100 dark:border-gray-800 pt-4 w-full text-left">
                  <div className="flex flex-col"><span className="text-[10px] text-subtext-light dark:text-subtext-dark font-bold uppercase mb-1">Profit</span><span className="text-lg font-bold text-green-500 font-display">+152đ</span></div>
                  <div className="flex flex-col text-right"><span className="text-[10px] text-subtext-light dark:text-subtext-dark font-bold uppercase mb-1">Yield</span><span className="text-lg font-bold text-primary font-display">5% APY</span></div>
                </div>
              )}
            </div>
          </div>
        </section>

        <div className="grid grid-cols-2 gap-4 mb-10 px-5 w-full text-left">
          {/* NÚT DEPOSIT: Khóa ví đích là túi hiện tại */}
          <button 
            onClick={() => navigate('/top-up', { state: { targetId: pocket.id, fundingSource: 'external', lockTarget: true } })}
            className="group flex items-center justify-center gap-2 w-full bg-primary hover:bg-blue-700 text-white font-display font-bold py-4 rounded-2xl shadow-lg shadow-blue-500/25 transition-all transform active:scale-[0.98] text-left"
          >
            <span className="material-symbols-outlined">add</span> Deposit
          </button>

          {/* NÚT WITHDRAW: Khóa ví nguồn là túi hiện tại */}
          <button 
            onClick={() => navigate('/top-up', { state: { sourceId: pocket.id, fundingSource: 'internal', lockSource: true } })}
            className="group flex items-center justify-center gap-2 w-full bg-blue-50 dark:bg-blue-900/40 hover:bg-blue-100 text-primary dark:text-blue-300 font-display font-bold py-4 rounded-2xl transition-all transform active:scale-[0.98] text-left"
          >
            <span className="material-symbols-outlined">remove</span> Withdraw
          </button>
        </div>

        <div className="space-y-4 pb-10 px-5 w-full text-left">
          <div className="flex items-center justify-between px-1 mb-2 text-left">
            <h3 className="text-lg font-bold font-display text-text-light dark:text-text-dark">Recent Activity</h3>
            <button className="text-sm font-semibold text-primary hover:underline text-left">View All</button>
          </div>
          <div className="space-y-3 w-full text-left">
            {pocket.transactions && pocket.transactions.length > 0 ? (
              [...pocket.transactions].reverse().map(tx => (
                <ActivityItem key={tx.id} icon={tx.type === 'TOPUP' ? 'account_balance_wallet' : (tx.type === 'PAYMENT' ? 'shopping_bag' : 'swap_horiz')} title={tx.description} time={new Date(tx.created_at).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit' })} amount={(tx.amount > 0 ? '+' : '') + formatCurrency(tx.amount) + 'đ'} isPositive={tx.amount > 0} />
              ))
            ) : (
              <div className="text-center py-12 bg-white dark:bg-card-dark rounded-3xl border border-dashed border-gray-200 dark:border-gray-800 text-left"><p className="text-sm text-subtext-light">No transactions yet</p></div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

const ActivityItem = ({ icon, title, time, amount, isPositive }) => (
  <div className="flex items-center justify-between p-4 bg-white dark:bg-card-dark rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-all text-left">
    <div className="flex items-center gap-4 text-left">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${isPositive ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-500'}`}>
        <span className="material-symbols-outlined text-[20px]">{icon}</span>
      </div>
      <div className="text-left">
        <h4 className="text-sm font-bold text-text-light dark:text-text-dark text-left">{title}</h4>
        <p className="text-[10px] text-subtext-light dark:text-subtext-dark mt-0.5 text-left">{time}</p>
      </div>
    </div>
    <span className={`text-sm font-bold font-display ${isPositive ? 'text-green-600' : 'text-text-light'}`}>{amount}</span>
  </div>
);

export default SavingPocket;
