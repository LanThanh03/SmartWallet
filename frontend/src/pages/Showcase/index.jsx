import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DashboardMobile from '../Dashboard/DashboardMobile';
import TopUpMobile from '../TopUp/TopUpMobile';
import SavingMobile from '../SavingPocket/SavingMobile';
import { ViewContext } from '../../App';

const SHOWCASE_SECTIONS = [
  {
    id: 'intro',
    title: 'Interactive Case Study.',
    description: 'SmartWallet không chỉ là một ứng dụng tài chính, mà là một trải nghiệm mô phỏng dòng tiền thời gian thực. Hãy cuộn xuống để khám phá các module cốt lõi.',
    features: ['Giao diện mượt mà 60fps', 'Tính lãi suất từng giây', 'Mô phỏng 2 chiều (Top up / Withdraw)'],
    code: '// Developed by Thanh-AI - Portfolio Project 2026',
    screen: 'DASHBOARD'
  },
  {
    id: 'dashboard',
    title: 'Trang Dashboard (Hub Trung tâm)',
    description: 'Đây là nơi tập trung mọi thông tin. Chúng tôi thiết kế thẻ số dư chính với hiệu ứng Glassmorphism và biểu đồ dòng tiền thời gian thực.',
    features: ['Số dư tổng (Total Balance)', 'Lãi suất tích lũy thời gian thực', 'Phân loại túi tiền thông minh'],
    code: 'const { totalBalance } = useWallet();',
    screen: 'DASHBOARD'
  },
  {
    id: 'topup',
    title: 'Luồng Nạp tiền đa năng',
    description: 'Tính năng nạp tiền (Top Up) hỗ trợ cả nguồn tiền bên ngoài và chuyển khoản nội bộ giữa các túi tiền. Hiệu ứng chuyển động tween giúp người dùng không bị mất phương hướng.',
    features: ['Nguồn tiền Ngân hàng liên kết', 'Chuyển khoản nội bộ (Internal Transfer)', 'Xác thực mã OTP 2 lớp'],
    code: 'navigate("/top-up", { state: { fundingSource: "external" } });',
    screen: 'TOPUP'
  },
  {
    id: 'pockets',
    title: 'Túi tiền (Pockets) & Tiết kiệm',
    description: 'Chi tiết từng túi tiền thể hiện rõ ràng các giao dịch. Thuật toán tính lãi được chia nhỏ đến từng giây để người dùng cảm nhận được giá trị đồng tiền đang tăng lên.',
    features: ['Biểu đồ lịch sử chi tiêu', 'Rút tiền linh hoạt', 'Cài đặt mục tiêu tiết kiệm'],
    code: 'const accruedInterest = balance * rate / 365 / 24 / 3600;',
    screen: 'SAVING'
  }
];

const IPhoneSimulator = ({ screen }) => {
  return (
    <div className="relative border-[#1E293B] bg-[#1E293B] border-[12px] rounded-[3.5rem] h-[780px] w-[370px] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.3)] overflow-hidden scale-95 origin-top">
      <div className="w-full h-full bg-white relative flex flex-col">
        {/* Status Bar */}
        <div className="h-10 shrink-0 flex items-center justify-between px-8 pt-2 bg-white z-10">
          <span className="text-[13px] font-bold text-black">9:41</span>
          <div className="flex gap-1.5 text-black"><span className="material-symbols-outlined text-[18px]">signal_cellular_alt</span><span className="material-symbols-outlined text-[18px]">battery_full</span></div>
        </div>
        
        {/* Dynamic App Content */}
        <div className="flex-1 overflow-hidden relative bg-white">
          <ViewContext.Provider value={{ forceMobile: true }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={screen}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="absolute inset-0 w-full h-full overflow-y-auto no-scrollbar"
              >
                {screen === 'DASHBOARD' && <DashboardMobile />}
                {screen === 'TOPUP' && <TopUpMobile onNext={() => {}} />}
                {screen === 'SAVING' && <SavingMobile />}
              </motion.div>
            </AnimatePresence>
          </ViewContext.Provider>
        </div>

        {/* Home Indicator */}
        <div className="h-6 flex justify-center items-end pb-2 bg-white">
          <div className="w-28 h-1 bg-black/10 rounded-full"></div>
        </div>
      </div>
      <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-24 h-5 bg-black rounded-full z-[20]"></div>
    </div>
  );
};

const Showcase = () => {
  const [activeScreen, setActiveScreen] = useState('DASHBOARD');
  const sectionRefs = useRef({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const screen = entry.target.getAttribute('data-screen');
            setActiveScreen(screen);
          }
        });
      },
      { threshold: 0.5, rootMargin: "-10% 0% -10% 0%" }
    );

    Object.values(sectionRefs.current).forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex bg-[#F8FAFC] w-full min-h-screen font-body text-left relative overflow-x-hidden text-slate-900">
      {/* 1. SIDEBAR (CHAPTERS) - FIXED */}
      <div className="fixed top-0 left-0 w-[15%] h-screen border-r border-slate-200/50 flex flex-col p-8 bg-white/80 backdrop-blur-md z-[100]">
        <div className="flex items-center gap-2 mb-12">
          <div className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center shadow-lg"><span className="material-symbols-outlined text-white text-sm font-bold">auto_stories</span></div>
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-800">Showcase</p>
        </div>
        <div className="space-y-6">
          {SHOWCASE_SECTIONS.map(s => (
            <div 
               key={s.id} 
               className={`text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer hover:text-primary ${activeScreen === s.screen && s.id !== 'intro' ? 'text-primary border-l-2 border-primary pl-4' : 'text-slate-400 pl-4 border-l-2 border-transparent opacity-60'}`}
               onClick={() => sectionRefs.current[s.id].scrollIntoView({ behavior: 'smooth' })}
            >
              {s.id}
            </div>
          ))}
        </div>
      </div>

      {/* 2. MAIN DOCS CONTENT (SCROLLABLE) */}
      <div className="ml-[15%] w-[50%] px-16 py-32 space-y-64 z-10">
        {SHOWCASE_SECTIONS.map((section) => (
          <div 
            key={section.id} 
            data-screen={section.screen}
            ref={el => sectionRefs.current[section.id] = el}
            className={`transition-all duration-1000 ${activeScreen === section.screen ? 'opacity-100 translate-x-0' : 'opacity-20 -translate-x-4 blur-sm'}`}
          >
            <div className="space-y-8 max-w-xl">
               <h2 className={`text-4xl font-display font-black text-slate-900 leading-tight ${section.id === 'intro' ? 'text-6xl italic' : ''}`}>{section.title}</h2>
               <p className="text-slate-600 text-lg leading-relaxed">{section.description}</p>
               
               <div className="grid grid-cols-1 gap-4">
                  {section.features.map(f => (
                    <div key={f} className="flex items-center gap-3 p-5 bg-white border border-slate-100 rounded-3xl shadow-sm">
                       <span className="material-symbols-outlined text-green-500 text-xl font-bold">check_circle</span>
                       <span className="font-bold text-slate-800 text-sm italic">{f}</span>
                    </div>
                  ))}
               </div>

               <div className="bg-[#1E293B] p-6 rounded-[2rem] border border-white/10 shadow-xl overflow-hidden relative group">
                  <div className="absolute top-3 right-3 opacity-20 group-hover:opacity-100 transition-opacity"><span className="material-symbols-outlined text-white text-xs">code</span></div>
                  <code className="text-blue-300 font-mono text-[13px]">{section.code}</code>
               </div>
            </div>
          </div>
        ))}
        <div className="h-64"></div>
      </div>

      {/* 3. APP SIMULATOR - FIXED ON THE RIGHT */}
      <div className="fixed top-0 right-0 w-[35%] h-screen flex items-center justify-center pr-10 z-[50] pointer-events-none">
         <div className="relative pointer-events-auto">
            <div className="absolute -top-12 -left-12 w-32 h-32 bg-primary/10 rounded-full blur-[60px] animate-pulse"></div>
            <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-blue-400/10 rounded-full blur-[60px]"></div>
            <IPhoneSimulator screen={activeScreen} />
         </div>
      </div>
    </div>
  );
};

export default Showcase;
