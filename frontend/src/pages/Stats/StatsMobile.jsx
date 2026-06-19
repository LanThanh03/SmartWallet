import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const StatsMobile = () => {
  const navigate = useNavigate();
  const [activeMainTab, setActiveMainTab] = useState('spending');
  const [activeSubTab, setActiveSubTab] = useState('sub');
  
  // THẦY MARK: Quản lý tháng đang được chọn (0 là xa nhất, 5 là tháng hiện tại)
  const [selectedMonthIndex, setSelectedMonthIndex] = useState(5);
  
  const [pockets, setPockets] = useState([]);
  const [statsData, setStatsData] = useState({
    totalSpending: 0,
    totalIncome: 0,
    spendingByPocket: [],
    incomeByPocket: []
  });

  // Tạo danh sách 6 tháng gần nhất kèm thông tin Tháng/Năm thật
  const getLast6Months = () => {
    const months = [];
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const now = new Date();
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      months.push({
        label: monthNames[d.getMonth()],
        month: d.getMonth(),
        year: d.getFullYear(),
        h: ['h-16', 'h-24', 'h-20', 'h-28', 'h-24', 'h-32'][5-i] // Chiều cao mô phỏng cho đẹp
      });
    }
    return months;
  };

  const chartMonths = getLast6Months();

  useEffect(() => {
    fetch('http://localhost:8000/api/pockets')
      .then(res => res.json())
      .then(data => {
        const userPockets = data.filter(p => !p.is_system);
        
        // Lấy thông tin Tháng/Năm từ cột đang được chọn
        const targetMonth = chartMonths[selectedMonthIndex].month;
        const targetYear = chartMonths[selectedMonthIndex].year;

        let totalS = 0; let totalI = 0;
        const sByP = []; const iByP = [];

        userPockets.forEach(pocket => {
          let pS = 0; let pI = 0;
          if (pocket.transactions) {
            pocket.transactions.forEach(tx => {
              const txDate = new Date(tx.created_at);
              // LỌC CHÍNH XÁC THEO THÁNG USER BẤM VÀO
              if (txDate.getMonth() === targetMonth && txDate.getFullYear() === targetYear) {
                if (tx.amount < 0) pS += Math.abs(tx.amount);
                else pI += tx.amount;
              }
            });
          }
          if (pS > 0) {
            sByP.push({ name: pocket.name, amount: pS, category: pocket.category, icon: pocket.is_main ? 'account_balance_wallet' : (pocket.category === 'Saving' ? 'savings' : 'shopping_bag') });
            totalS += pS;
          }
          if (pI > 0) {
            iByP.push({ name: pocket.name, amount: pI, category: pocket.category, icon: pocket.is_main ? 'account_balance_wallet' : (pocket.category === 'Saving' ? 'savings' : 'shopping_bag') });
            totalI += pI;
          }
        });

        setStatsData({
          totalSpending: totalS,
          totalIncome: totalI,
          spendingByPocket: sByP.sort((a, b) => b.amount - a.amount),
          incomeByPocket: iByP.sort((a, b) => b.amount - a.amount)
        });
      })
      .catch(err => console.error(err));
  }, [activeMainTab, selectedMonthIndex]); // Chạy lại khi đổi Thu/Chi HOẶC đổi Tháng

  const formatCurrency = (amount) => new Intl.NumberFormat('vi-VN').format(amount);

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-0 flex flex-col text-left">
      <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 text-left">
        <div className="flex items-center p-4 justify-between max-w-md mx-auto w-full text-left">
          <button onClick={() => navigate(-1)} className="flex items-center justify-center p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
            <span className="material-symbols-outlined text-slate-900 dark:text-slate-100 text-left">arrow_back</span>
          </button>
          <h1 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10 text-left">Statistics</h1>
        </div>
      </header>

      <main className="flex-1 max-w-md mx-auto w-full pb-12 overflow-y-auto no-scrollbar px-4 text-left">
        <div className="mt-6 bg-slate-100 dark:bg-slate-800/50 p-1 rounded-2xl flex items-center mb-6 text-left">
          <button onClick={() => setActiveMainTab('spending')} className={`flex-1 py-2.5 rounded-xl transition-all duration-300 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 ${activeMainTab === 'spending' ? 'bg-white dark:bg-card-dark shadow-sm text-primary' : 'text-slate-400'}`}>Spending</button>
          <button onClick={() => setActiveMainTab('income')} className={`flex-1 py-2.5 rounded-xl transition-all duration-300 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 ${activeMainTab === 'income' ? 'bg-white dark:bg-card-dark shadow-sm text-primary' : 'text-slate-400'}`}>Income</button>
        </div>

        <section className="text-left">
          <div className="rounded-3xl p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-soft text-left">
            <div className="mb-6 text-left">
              <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-1.5 text-left text-left">
                Monthly {activeMainTab} • {chartMonths[selectedMonthIndex].label} {chartMonths[selectedMonthIndex].year}
              </p>
              <p className="text-3xl font-display font-black text-slate-900 dark:text-white text-left text-left">
                {formatCurrency(activeMainTab === 'spending' ? statsData.totalSpending : statsData.totalIncome)} <span className="text-lg font-normal text-slate-400">đ</span>
              </p>
            </div>
            
            <div className="flex items-end justify-between h-32 gap-3 mt-4 text-left text-left">
              {chartMonths.map((item, i) => (
                <div 
                  key={i} 
                  onClick={() => setSelectedMonthIndex(i)}
                  className="flex flex-col items-center gap-2 flex-1 cursor-pointer group text-left"
                >
                  <div className={`w-full transition-all duration-500 rounded-t-xl ${item.h} ${selectedMonthIndex === i ? 'bg-primary shadow-glow-blue' : 'bg-blue-50 dark:bg-blue-900/20 group-hover:bg-blue-100'}`}></div>
                  <span className={`text-[10px] font-bold uppercase tracking-tighter ${selectedMonthIndex === i ? 'text-primary' : 'text-slate-400'}`}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-8 text-left">
          <div className="flex border-b border-slate-100 dark:border-slate-800 mb-6 text-left">
            <button 
              onClick={() => setActiveSubTab('sub')}
              className={`flex-1 py-3 text-center text-[10px] font-black uppercase tracking-widest transition-all ${activeSubTab === 'sub' ? 'text-primary border-b-2 border-primary' : 'text-slate-400'}`}
            >
              Sub-category
            </button>
            <button 
              onClick={() => setActiveSubTab('parent')}
              className={`flex-1 py-3 text-center text-[10px] font-black uppercase tracking-widest transition-all ${activeSubTab === 'parent' ? 'text-primary border-b-2 border-primary' : 'text-slate-400'}`}
            >
              Parent Category
            </button>
          </div>

          <div className="divide-y divide-slate-50 dark:divide-slate-800 bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-100 dark:border-slate-800 shadow-soft text-left">
            {activeSubTab === 'sub' ? (
              (activeMainTab === 'spending' ? statsData.spendingByPocket : statsData.incomeByPocket).length > 0 ? (
                (activeMainTab === 'spending' ? statsData.spendingByPocket : statsData.incomeByPocket).map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-5 hover:bg-blue-50/30 transition-colors cursor-pointer text-left">
                    <div className="flex items-center gap-4 text-left">
                      <div className="w-10 h-10 rounded-2xl flex items-center justify-center bg-blue-50 text-primary">
                        <span className="material-symbols-outlined text-xl">{item.icon}</span>
                      </div>
                      <div className="text-left">
                        <span className="font-bold text-sm text-slate-700 dark:text-slate-200">{item.name}</span>
                        <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">{item.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-left">
                      <span className={`font-bold text-sm ${activeMainTab === 'spending' ? 'text-slate-900 dark:text-white' : 'text-primary'}`}>
                        {activeMainTab === 'spending' ? '-' : '+'}{formatCurrency(item.amount)}đ
                      </span>
                      <span className="material-symbols-outlined text-slate-300 text-sm">chevron_right</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-10 text-center opacity-30">
                  <span className="material-symbols-outlined text-4xl mb-2">analytics</span>
                  <p className="text-xs font-bold uppercase tracking-widest text-center">No data for {chartMonths[selectedMonthIndex].label}</p>
                </div>
              )
            ) : (
              <div className="p-10 text-center opacity-30 text-center text-center"><span className="material-symbols-outlined text-4xl mb-2 text-center text-center text-center">category</span><p className="text-xs font-bold uppercase tracking-widest text-center text-center text-center text-center">Parent analysis coming soon</p></div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default StatsMobile;
