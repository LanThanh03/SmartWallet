import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

// Small Helper Components for Mobile
const ActionIcon = ({ icon, label }) => (
  <div className="flex flex-col items-center gap-2 group cursor-pointer text-left">
    <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-300">
      <span className="material-symbols-outlined text-[24px]">{icon}</span>
    </div>
    <span className="text-[10px] font-bold tracking-wide text-subtext-light dark:text-subtext-dark text-left">{label}</span>
  </div>
);

const PocketItem = ({ icon, label, amount, color, bgColor, badge }) => (
  <div className="bg-white dark:bg-card-dark p-5 rounded-2xl shadow-sm border border-gray-100/50 dark:border-gray-800 flex items-center justify-between group hover:shadow-lg transition-all duration-300 cursor-pointer w-full text-left text-left">
    <div className="flex items-center gap-4 text-left">
      <div className={`h-12 w-12 rounded-xl ${bgColor} flex items-center justify-center ${color} shadow-sm border border-blue-100`}>
        <span className="material-symbols-outlined text-[24px]">{icon}</span>
      </div>
      <div className="text-left">
        <div className="flex items-center gap-2 mb-0.5">
          <p className="text-xs text-subtext-light dark:text-subtext-dark font-semibold tracking-wide text-left">{label}</p>
          {badge && <span className="px-1.5 py-0.5 rounded bg-orange-100 text-accent text-[9px] font-bold tracking-wider">{badge}</span>}
        </div>
        <p className="text-lg font-bold text-text-light dark:text-text-dark font-display tracking-tight text-left">{amount} <span className="text-sm font-normal text-subtext-light">đ</span></p>
      </div>
    </div>
    <span className="material-symbols-outlined text-gray-300 group-hover:text-primary transition-colors text-left">chevron_right</span>
  </div>
);

const NavItem = ({ icon, label, active }) => (
  <li>
    <div className={`flex flex-col items-center gap-1.5 ${active ? 'text-primary' : 'text-subtext-light'} group cursor-pointer`}>
      <span className="material-symbols-outlined text-[28px] group-hover:scale-110 transition-transform">{icon}</span>
      <span className="text-[10px] font-bold tracking-wider">{label}</span>
    </div>
  </li>
);

const DashboardMobile = () => {
  const [pockets, setPockets] = useState([]);
  const [totalBalance, setTotalBalance] = useState(0);
  const [hoveredPocket, setHoveredPocket] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [activeTab, setActiveTab] = useState('recent');
  const [allTransactions, setAllTransactions] = useState([]);

  useEffect(() => {
    fetch('http://localhost:8000/api/pockets')
      .then(res => res.json())
      .then(data => {
        const userPockets = data.filter(p => p.is_system === false);
        setTotalBalance(userPockets.reduce((sum, p) => sum + p.balance, 0));
        const txs = [];
        userPockets.forEach(p => {
          if (p.transactions && p.transactions.length > 0) {
            p.transactions.forEach(t => { txs.push({...t, pocketName: p.name}); });
          }
        });
        setAllTransactions(txs.sort((a, b) => new Date(b.created_at) - new Date(a.created_at)));
        const colors = ['#2563eb', '#f97316', '#22d3ee', '#8b5cf6', '#ec4899', '#10b981'];
        setPockets(userPockets.map((p, index) => ({
          ...p,
          icon: p.is_main ? 'account_balance_wallet' : p.category === 'Saving' ? 'trending_up' : p.category === 'Shopping' ? 'shopping_bag' : 'receipt_long',
          hexColor: colors[index % colors.length],
          bgColor: p.is_main ? 'bg-blue-50' : 'bg-orange-50'
        })));
      })
      .catch(err => console.error("Lỗi:", err));
  }, []);

  const formatCurrency = (amount) => new Intl.NumberFormat('vi-VN').format(amount);

  const calculateChartSegments = () => {
    let currentOffset = 0;
    const circumference = 2 * Math.PI * 40;
    if (pockets.length === 0) return [];
    const basePercent = 0.08; 
    const totalBase = basePercent * pockets.length;
    const remainingPool = Math.max(0, 1 - totalBase);
    return pockets.map(p => {
      const realPercentage = totalBalance > 0 ? (p.balance / totalBalance) : (1 / pockets.length);
      const visualPercentage = basePercent + (realPercentage * remainingPool);
      const segmentLength = visualPercentage * circumference;
      const res = { ...p, dashArray: `${segmentLength} ${circumference}`, dashOffset: -currentOffset, displayPercentage: (realPercentage * 100).toFixed(1) };
      currentOffset += segmentLength;
      return res;
    });
  };

  const segments = calculateChartSegments();
  const groupTransactionsByDate = (transactions) => {
    const groups = {};
    transactions.forEach(tx => {
      const date = new Date(tx.created_at).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
      if (!groups[date]) groups[date] = [];
      groups[date].push(tx);
    });
    return groups;
  };
  const groupedTransactions = groupTransactionsByDate(allTransactions);

  return (
    <div className="bg-background-light dark:bg-background-dark font-body antialiased transition-colors duration-200 min-h-0 pb-32 selection:bg-primary selection:text-white relative text-left">
      <div className="relative w-full bg-gradient-to-b from-blue-600 via-blue-500 to-background-light dark:from-blue-900 dark:via-background-dark dark:to-background-dark pb-2 rounded-b-3xl overflow-hidden text-left pt-8">
        <div className="absolute top-[-20%] left-[-10%] w-[120%] h-[500px] bg-gradient-to-tr from-cyan-400/30 to-blue-400/30 rounded-full blur-[100px] pointer-events-none text-left"></div>
        <div className="relative z-40 px-6 pt-4 pb-2 flex justify-between items-center text-left">
          <div className="flex items-center gap-4 text-left">
            <div className="h-10 w-10 rounded-full p-0.5 bg-white/30 backdrop-blur-sm border border-white/40 shadow-sm text-left">
              <div className="h-full w-full rounded-full bg-white dark:bg-gray-800 overflow-hidden text-left">
                <img alt="Avatar" className="h-full w-full object-cover text-left" src="https://lh3.googleusercontent.com/aida-public/AB6AXuADXqU5VlR1dbaX6XR-Y5eC3Cx7YiGa82AJ3X6Ix-TVDOhJ2Sqy1s9OvbbW-s0l7PDadBPCyPFBz69ibdaWlxI1vRo4GL4j_okFHu-WCXvjQ5bJnqBtUUS9hPVlwzBZQvYfgtx3W32kOA0pg_UYJ0VbqPz_ebU7RSK7h94h1vNu_I-UE8Q9zT7K1OOtJrL5awSDYVI3Scq4ctmFM7lyn_zwg5W4ipDdW9gEJSJzcpkO-FtGJBqXhSlsN_C0VhkbuZh7RXqud9xtZcs"/>
              </div>
            </div>
            <div className="text-left">
              <p className="text-[10px] text-white/90 font-semibold tracking-widest opacity-90 text-left">Welcome</p>
              <h2 className="text-base font-display font-bold text-white leading-tight tracking-wide drop-shadow-sm text-left">Core User</h2>
            </div>
          </div>
          <button className="relative p-2 rounded-full bg-white/20 backdrop-blur-md shadow-sm hover:bg-white/30 text-white group border border-white/20 text-left text-left"><span className="material-symbols-outlined text-[20px] text-left text-left">notifications</span></button>
        </div>
        <main className="px-6 relative z-30 mt-2 text-left">
          <section className="relative overflow-hidden rounded-3xl bg-white/90 dark:bg-card-dark/95 backdrop-blur-xl p-5 border border-white/50 dark:border-white/10 text-left text-left text-left">
            <div className="flex flex-col items-center text-center mb-2">
              <p className="text-xs font-bold text-subtext-light tracking-widest mb-2 flex items-center justify-center gap-1 text-center">Total Net Worth <span className="material-symbols-outlined text-[14px]">visibility</span></p>
              <h1 className="text-3xl leading-none font-display font-bold tracking-tight text-text-light">{formatCurrency(totalBalance)} <span className="text-lg ml-1 opacity-60 font-medium">đ</span></h1>
              <p className="text-xs text-primary font-medium mt-1 bg-primary/10 px-2 py-0.5 rounded-full text-center">+2.4% this month</p>
            </div>
            <div className="grid grid-cols-4 gap-2 mt-2 border-t border-gray-100 pt-4 text-left text-left">
              <Link to="/top-up"><ActionIcon icon="add" label="Top Up" /></Link>
              <ActionIcon icon="arrow_forward" label="Transfer" />
              <Link to="/scan"><ActionIcon icon="qr_code_scanner" label="Scan" /></Link>
              <ActionIcon icon="credit_card" label="Cards" />
            </div>
          </section>
        </main>
      </div>

      <div className="px-6 space-y-8 mt-4 relative z-20 text-left">
        <section className="text-left text-left text-left">
          <div className="flex justify-between items-center mb-6 px-2 text-left text-left">
            <h3 className="text-xl font-display font-bold text-text-light tracking-wide text-left">My Pockets</h3>
            <Link to="/create-pocket" className="bg-primary/10 text-primary text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1 text-left text-left text-left text-left"><span className="material-symbols-outlined text-[14px] font-bold text-left text-left text-left text-left">add</span> Create</Link>
          </div>
          <div className="space-y-4 text-left">{pockets.map(p => (<Link key={p.id} to={`/saving-pocket/${p.id}`} className="block text-left text-left"><PocketItem icon={p.icon} label={p.name} amount={formatCurrency(p.balance)} color={p.is_main ? 'text-primary' : 'text-accent'} hexColor={p.hexColor} bgColor={p.bgColor} /></Link>))}</div>
        </section>

        {/* THẦY MARK: NÂNG CẤP ASSET OVERVIEW TO ĐẸP NGAY NGẮN */}
        <section className="mt-8 text-left" onMouseMove={(e) => setMousePos({ x: e.clientX - e.currentTarget.getBoundingClientRect().left, y: e.clientY - e.currentTarget.getBoundingClientRect().top })}>
          <h3 className="text-xl font-display font-bold text-text-light tracking-wide mb-6 px-2 text-left text-left">Asset Overview</h3>
          <div className="bg-white dark:bg-card-dark p-8 rounded-[2.5rem] shadow-soft border border-gray-100/50 dark:border-gray-800 mb-8 relative text-left">
            <div className="flex items-center justify-center relative py-4 text-left">
              <div className="relative w-64 h-64 scale-105 transition-transform duration-700 text-left">
                <svg className="transform -rotate-90 w-full h-full" viewBox="0 0 100 100">
                  <circle className="text-gray-50 dark:text-gray-800/50" cx="50" cy="50" fill="none" r="40" stroke="currentColor" strokeWidth="12"></circle>
                  {segments.map((s) => (
                    <circle key={s.id} cx="50" cy="50" fill="none" r="40" stroke={s.hexColor} strokeWidth="12" strokeDasharray={s.dashArray} strokeDashoffset={s.dashOffset} strokeLinecap="round" className="transition-all duration-500 cursor-pointer hover:stroke-[16px] hover:filter hover:drop-shadow-[0_0_8px_rgba(0,0,0,0.1)] text-left" onMouseEnter={() => setHoveredPocket(s)} onMouseLeave={() => setHoveredPocket(null)}></circle>
                  ))}
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] mb-1 text-center">Net Worth</span>
                  <span className="text-2xl font-display font-black text-text-light dark:text-white text-center">{formatCurrency(totalBalance)}</span>
                  <span className="text-[10px] text-slate-400 font-medium mt-1 text-center">VND</span>
                </div>
              </div>
            </div>
            {hoveredPocket && (
              <div className="absolute pointer-events-none bg-slate-900/95 backdrop-blur-md shadow-2xl text-white px-4 py-2.5 rounded-2xl text-[11px] font-bold z-[500] flex items-center gap-3 border border-white/20 animate-in fade-in zoom-in duration-200 text-left" style={{ left: `${mousePos.x}px`, top: `${mousePos.y - 15}px`, transform: 'translate(-50%, -100%)' }}>
                <div className="w-2.5 h-2.5 rounded-full shadow-sm text-left" style={{ backgroundColor: hoveredPocket.hexColor }}></div>
                <div className="flex flex-col text-left">
                  <span className="opacity-70 text-[9px] uppercase tracking-wider text-left text-left">{hoveredPocket.name}</span>
                  <span className="text-left text-left">{formatCurrency(hoveredPocket.balance)}đ ({hoveredPocket.displayPercentage}%)</span>
                </div>
              </div>
            )}
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 mt-10 pt-6 border-t border-gray-50 dark:border-gray-800 text-left">
              {pockets.map(p => (
                <div key={p.id} className="flex items-center gap-2.5 px-2 text-left">
                  <span className="w-3 h-3 rounded-full flex-shrink-0 shadow-inner text-left" style={{ backgroundColor: p.hexColor }}></span>
                  <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide truncate text-left">{p.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mb-24 text-left">
          <div className="bg-gray-100 dark:bg-gray-800 p-1 rounded-2xl flex mb-6 text-left">
            <button onClick={() => setActiveTab('recent')} className={`flex-1 py-2.5 rounded-xl transition-all text-xs font-bold ${activeTab === 'recent' ? 'bg-white dark:bg-card-dark shadow-sm text-primary' : 'text-subtext-light'}`}>Recent Activity</button>
            <button onClick={() => setActiveTab('fluctuations')} className={`flex-1 py-2.5 rounded-xl transition-all text-xs font-bold ${activeTab === 'fluctuations' ? 'bg-white dark:bg-card-dark shadow-sm text-primary' : 'text-subtext-light'}`}>Fluctuations</button>
          </div>
          <div className="space-y-6 text-left text-left">
            {Object.keys(groupedTransactions).length > 0 ? (
              Object.entries(groupedTransactions).map(([date, txs]) => (
                <div key={date} className="space-y-3 text-left text-left">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-2 text-left text-left">{date}</h4>
                  <div className="space-y-2 text-left">
                    {txs.map(tx => (
                      <div key={tx.id} className="bg-white dark:bg-card-dark p-4 rounded-2xl border border-gray-100 dark:border-gray-800 flex items-center justify-between group transition-all hover:shadow-md text-left text-left text-left">
                        <div className="flex items-center gap-4 text-left text-left">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${tx.amount > 0 ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-500'}`}>
                            <span className="material-symbols-outlined text-[20px]">{tx.type === 'INTEREST' ? 'trending_up' : (tx.amount > 0 ? 'south_west' : 'north_east')}</span>
                          </div>
                          <div className="text-left text-left text-left">
                            <p className="text-sm font-bold text-text-light dark:text-text-dark text-left text-left">{tx.description}</p>
                            {activeTab === 'fluctuations' ? (
                              <p className="text-[10px] text-slate-400 font-medium text-left text-left text-left">TK: ****{tx.pocket_id?.slice(-4) || '0000'} • Số dư: {formatCurrency(tx.balance_after)}đ</p>
                            ) : (
                              <p className="text-[10px] text-slate-400 font-medium text-left text-left text-left">{new Date(tx.created_at).toLocaleTimeString('vi-VN', {hour:'2-digit', minute:'2-digit'})} • {tx.pocketName}</p>
                            )}
                          </div>
                        </div>
                        <p className={`text-sm font-display font-bold text-left ${tx.amount > 0 ? 'text-green-600' : 'text-slate-900 dark:text-white'}`}>
                          {tx.amount > 0 ? '+' : ''}{formatCurrency(tx.amount)}đ
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12 opacity-30 text-center text-center"><span className="material-symbols-outlined text-4xl mb-2 text-center text-center">history</span><p className="text-sm text-center text-center">No transaction history</p></div>
            )}
          </div>
        </section>
      </div>

      <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-gray-100 pb-8 pt-5 px-8 z-40 rounded-t-3xl shadow-soft text-left text-left">
        <ul className="flex justify-between items-center text-left text-left text-left">
          <NavItem icon="home" label="Home" active />
          <Link to="/stats"><NavItem icon="pie_chart" label="Stats" /></Link>
          <li className="w-12 h-12 flex items-center justify-center -mt-8 bg-primary rounded-full shadow-floating text-white text-left text-left text-left text-left text-left text-left text-left text-left"><span className="material-symbols-outlined text-[28px] text-left text-left text-left">qr_code_scanner</span></li>
          <NavItem icon="chat_bubble" label="Chat" /><NavItem icon="person" label="Profile" />
        </ul>
      </nav>
    </div>
  );
};

export default DashboardMobile;
