import React, { useState, useEffect, createContext, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigationType } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Dashboard from './pages/Dashboard';
import CreatePocket from './pages/CreatePocket';
import SavingPocket from './pages/SavingPocket';
import TopUp from './pages/TopUp';
import Stats from './pages/Stats';
import AdminDashboard from './pages/Admin/AdminDashboard';
import ScanQR from './pages/ScanQR/index.jsx';
import QRPayment from './pages/QRPayment/index.jsx';
import Showcase from './pages/Showcase';

export const ViewContext = createContext({ forceMobile: false });

const DesktopShowcaseWrapper = ({ children }) => {
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024);
  const location = useLocation();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [stats, setStats] = useState({ aum: 10000000000 });

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', handleResize);
    const timer = setInterval(() => {
      setCurrentTime(new Date());
      setStats(prev => ({ ...prev, aum: prev.aum + Math.random() * 2 }));
    }, 1000);
    return () => { window.removeEventListener('resize', handleResize); clearInterval(timer); };
  }, []);

  if (!isDesktop) return <div className="w-full h-full relative overflow-hidden">{children}</div>;

  if (location.pathname.startsWith('/admin')) {
    return <div className="w-full h-screen bg-[#F8FAFC] text-slate-900 text-left">{children}</div>;
  }

  const isDashboard = location.pathname === '/';
  const statusBarBg = isDashboard ? 'bg-[#2f75ed]' : 'bg-white';
  const statusBarText = isDashboard ? 'text-white' : 'text-black';

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-slate-900 flex overflow-hidden font-body relative selection:bg-primary/20 text-left">
      <div className="w-[380px] p-12 flex flex-col justify-between z-10 text-left">
        <div className="space-y-12">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-soft border border-gray-100"><span className="material-symbols-outlined text-primary text-3xl font-bold">analytics</span></div>
            <div><h1 className="text-xl font-black tracking-tighter text-slate-800">CORE WALLET</h1><p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em]">BA Portfolio Case Study</p></div>
          </div>
          <div className="space-y-4"><h2 className="text-4xl font-display font-black leading-tight tracking-tighter text-slate-900">Fintech <br/>Product <span className="text-primary">Simulation.</span></h2><p className="text-slate-500 text-sm font-medium">Dòng tiền và lãi suất dồn tích theo thời gian thực.</p></div>
          <div className="bg-white/60 border border-white backdrop-blur-xl p-7 rounded-[2.5rem] shadow-soft-xl space-y-5">
            <div><p className="text-slate-400 text-[9px] font-black uppercase tracking-widest mb-1.5">Simulation Reserve Fund</p><p className="text-2xl font-display font-bold text-slate-900">{new Intl.NumberFormat('vi-VN').format(Math.floor(stats.aum))} <span className="text-xs text-slate-400 font-medium">đ</span></p></div>
            <div className="pt-4 border-t border-gray-100 flex justify-between items-center text-left"><div className="flex items-center gap-2"><span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span><span className="text-xs font-bold text-slate-600 tracking-tight">Engine Active</span></div><div className="px-3 py-1 bg-blue-50 rounded-full"><p className="text-[10px] font-bold text-primary">5% APY Mode</p></div></div>
          </div>
        </div>
        <div className="text-[10px] text-slate-400 font-bold tracking-widest uppercase opacity-60"><p>© 2026 Portfolio Showcase</p></div>
      </div>
      <div className="flex-1 relative flex items-center justify-center">
        <div className="relative z-20 border-[#1E293B] bg-[#1E293B] border-[12px] rounded-[3.5rem] h-[850px] w-[395px] shadow-[0_40px_80px_-15px_rgba(0,0,0,0.3)] scale-[0.9]">
          <div className="rounded-[2.8rem] overflow-hidden w-full h-full bg-white relative flex flex-col" style={{ transform: 'translateZ(0)', isolation: 'isolate' }}>
            <div className={`shrink-0 w-full h-12 flex items-center justify-between px-9 pt-4 z-[500] transition-colors duration-500 ${statusBarBg} ${statusBarText}`}>
              <span className="text-[13px] font-bold tracking-tight">{currentTime.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', hour12: false})}</span>
              <div className="flex items-center gap-1.5 opacity-90"><span className="material-symbols-outlined text-[16px] font-bold">signal_cellular_alt</span><span className="material-symbols-outlined text-[16px] font-bold">wifi</span><span className="material-symbols-outlined text-[20px] font-bold">battery_full</span></div>
            </div>
            <div className="absolute top-0 w-full h-8 bg-transparent z-[510] flex justify-center pt-2 pointer-events-none text-left"><div className="w-28 h-6 bg-black rounded-full flex items-center justify-end px-4 text-left"><div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse text-left"></div></div></div>
            <div className="flex-1 w-full relative overflow-y-auto no-scrollbar">
              <ViewContext.Provider value={{ forceMobile: true }}>{children}</ViewContext.Provider>
            </div>
          </div>
        </div>
      </div>
      <div className="w-[380px] p-12 flex flex-col justify-center space-y-10 z-10 bg-white/30 backdrop-blur-md border-l border-gray-200/50 text-left">
        <h3 className="text-primary font-black text-[10px] uppercase tracking-[0.3em] mb-8">Simulation Logic</h3>
        <div className="space-y-6">
          {[
            { icon: "account_tree", title: "Pooling Mechanism", desc: "Luồng tiền User nạp vào được gom trực tiếp vào Quỹ dự trữ." },
            { icon: "hourglass_empty", title: "Daily Accrual", desc: "Tính lãi dồn tích chính xác đến 10 chữ số thập phân." }
          ].map((item, i) => (
            <div key={i} className="flex gap-4"><div className="w-8 h-8 rounded-xl bg-white shadow-sm border border-gray-100 flex items-center justify-center text-slate-400 flex-shrink-0 text-left"><span className="material-symbols-outlined text-[18px]">{item.icon}</span></div><div className="text-left"><h5 className="font-bold text-slate-800 text-xs uppercase tracking-wider">{item.title}</h5><p className="text-[11px] text-slate-500 mt-1.5 leading-relaxed font-medium">{item.desc}</p></div></div>
          ))}
        </div>
      </div>
    </div>
  );
};

const AnimatedRoutes = () => {
  const location = useLocation();
  const navigationType = useNavigationType();
  const isBack = navigationType === 'POP' || location.pathname === '/';
  const variants = { initial: (isBack) => ({ x: isBack ? '-100%' : '100%' }), animate: { x: 0 }, exit: (isBack) => ({ x: isBack ? '100%' : '-100%' }) };
  return (
    <div className="relative w-full h-full">
      <AnimatePresence custom={isBack} initial={false}>
        <motion.div key={location.pathname} custom={isBack} variants={variants} initial="initial" animate="animate" exit="exit" transition={{ type: "tween", ease: "easeInOut", duration: 0.2 }} style={{ position: 'absolute', width: '100%', height: '100%' }}>
          <Routes location={location}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/create-pocket" element={<CreatePocket />} />
            <Route path="/saving-pocket/:id" element={<SavingPocket />} />
            <Route path="/top-up" element={<TopUp />} />
            <Route path="/stats" element={<Stats />} />
            <Route path="/scan" element={<ScanQR />} />
            <Route path="/payment" element={<QRPayment />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/showcase" element={<Showcase />} />
        <Route path="*" element={
          <div className="App overflow-x-hidden relative h-[100dvh] bg-background-light dark:bg-background-dark text-left">
            <DesktopShowcaseWrapper>
              <AnimatedRoutes />
            </DesktopShowcaseWrapper>
          </div>
        } />
      </Routes>
    </Router>
  );
}

export default App;
