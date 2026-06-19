import React from 'react';
import { Link } from 'react-router-dom';

const DashboardDesktop = () => (
  <div className="bg-background-light dark:bg-background-dark font-body antialiased text-text-light dark:text-text-dark h-screen overflow-hidden flex">
    {/* Sidebar */}
    <aside className="w-64 bg-sidebar flex flex-col justify-between h-full border-r border-slate-200 dark:border-gray-800 z-20 flex-shrink-0">
      <div className="p-8">
        <div className="flex items-center gap-3 mb-10">
          <h1 className="font-display font-bold text-2xl tracking-tight text-primary">Saving</h1>
        </div>
        <nav className="space-y-1.5">
          <a className="flex items-center gap-3 px-4 py-3 bg-sidebar-active text-sidebar-text rounded-xl font-semibold transition-all" href="#">
            <span className="material-symbols-outlined text-[22px]">dashboard</span>
            Dashboard
          </a>
          <a className="flex items-center gap-3 px-4 py-3 text-sidebar-text/80 hover:text-sidebar-text hover:bg-slate-200/50 rounded-xl transition-all group" href="#">
            <span className="material-symbols-outlined text-[22px] group-hover:scale-110 transition-transform">account_balance_wallet</span>
            My Pockets
          </a>
          <a className="flex items-center gap-3 px-4 py-3 text-sidebar-text/80 hover:text-sidebar-text hover:bg-slate-200/50 rounded-xl transition-all group" href="#">
            <span className="material-symbols-outlined text-[22px] group-hover:scale-110 transition-transform">pie_chart</span>
            Analytics
          </a>
          <a className="flex items-center gap-3 px-4 py-3 text-sidebar-text/80 hover:text-sidebar-text hover:bg-slate-200/50 rounded-xl transition-all group" href="#">
            <span className="material-symbols-outlined text-[22px] group-hover:scale-110 transition-transform">swap_horiz</span>
            Transactions
          </a>
          <a className="flex items-center gap-3 px-4 py-3 text-sidebar-text/80 hover:text-sidebar-text hover:bg-slate-200/50 rounded-xl transition-all group" href="#">
            <span className="material-symbols-outlined text-[22px] group-hover:scale-110 transition-transform">credit_card</span>
            Cards
          </a>
        </nav>
      </div>
      <div className="p-8">
        <nav className="space-y-1">
          <a className="flex items-center gap-3 px-4 py-3 text-sidebar-text/70 hover:text-sidebar-text transition-all rounded-xl hover:bg-slate-200/50" href="#">
            <span className="material-symbols-outlined text-[22px]">settings</span>
            Settings
          </a>
          <a className="flex items-center gap-3 px-4 py-3 text-sidebar-text/70 hover:text-red-600 transition-all rounded-xl hover:bg-red-50/50" href="#">
            <span className="material-symbols-outlined text-[22px]">logout</span>
            Logout
          </a>
        </nav>
      </div>
    </aside>

    {/* Main Content */}
    <main className="flex-1 flex flex-col h-full overflow-hidden relative bg-[#F8FAFC]">
      <header className="px-8 py-5 bg-white border-b border-gray-100 dark:border-gray-800 flex justify-between items-center z-10">
        <div>
          <h2 className="text-2xl font-display font-bold text-text-light dark:text-white">Dashboard</h2>
          <p className="text-sm text-subtext-light dark:text-subtext-dark">Welcome back, User</p>
        </div>
        <div className="flex items-center gap-6">
          <div className="relative">
            <span className="material-symbols-outlined text-gray-400 hover:text-primary cursor-pointer transition-colors text-2xl">search</span>
          </div>
          <div className="relative">
            <span className="material-symbols-outlined text-gray-400 hover:text-primary cursor-pointer transition-colors text-2xl">notifications</span>
            <span className="absolute top-0 right-0 h-2.5 w-2.5 bg-red-500 rounded-full border-2 border-white dark:border-card-dark"></span>
          </div>
          <div className="h-10 w-10 rounded-full overflow-hidden border-2 border-gray-100 dark:border-gray-700">
            <img alt="User Avatar" className="h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuADXqU5VlR1dbaX6XR-Y5eC3Cx7YiGa82AJ3X6Ix-TVDOhJ2Sqy1s9OvbbW-s0l7PDadBPCyPFBz69ibdaWlxI1vRo4GL4j_okFHu-WCXvjQ5bJnqBtUUS9hPVlwzBZQvYfgtx3W32kOA0pg_UYJ0VbqPz_ebU7RSK7h94h1vNu_I-UE8Q9zT7K1OOtJrL5awSDYVI3Scq4ctmFM7lyn_zwg5W4ipDdW9gEJSJzcpkO-FtGJBqXhSlsN_C0VhkbuZh7RXqud9xtZcs"/>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Card Balance */}
          <section className="w-full bg-gradient-to-r from-primary to-blue-500 rounded-[2rem] p-8 text-white relative overflow-hidden shadow-floating">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-400/20 rounded-full blur-2xl translate-y-1/3 -translate-x-1/4 pointer-events-none"></div>
            <div className="relative z-10 flex justify-between items-end">
              <div>
                <p className="text-blue-100 font-medium mb-2 flex items-center gap-2">
                  Total Net Worth 
                  <span className="bg-white/20 p-1 rounded-md cursor-pointer hover:bg-white/30 transition-colors material-symbols-outlined text-[16px]">visibility</span>
                </p>
                <h1 className="text-5xl font-display font-bold mb-4 tracking-tight">614.825.000 <span className="text-2xl opacity-70 font-normal">VND</span></h1>
                <div className="flex items-center gap-3">
                  <span className="bg-green-400/20 text-green-100 px-3 py-1 rounded-lg text-sm font-semibold flex items-center gap-1 backdrop-blur-sm border border-green-400/30">
                    <span className="material-symbols-outlined text-[16px]">trending_up</span> +2.4%
                  </span>
                  <span className="text-blue-100 text-sm">vs last month</span>
                </div>
              </div>
              <div className="flex gap-4">
                <button className="flex flex-col items-center justify-center w-24 h-24 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-2xl transition-all border border-white/10 group">
                  <div className="h-10 w-10 rounded-full bg-white text-primary flex items-center justify-center mb-2 shadow-lg group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined">add</span>
                  </div>
                  <span className="text-xs font-semibold">Top Up</span>
                </button>
                <button className="flex flex-col items-center justify-center w-24 h-24 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-2xl transition-all border border-white/10 group">
                  <div className="h-10 w-10 rounded-full bg-white text-primary flex items-center justify-center mb-2 shadow-lg group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </div>
                  <span className="text-xs font-semibold">Transfer</span>
                </button>
                <button className="flex flex-col items-center justify-center w-24 h-24 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-2xl transition-all border border-white/10 group">
                  <div className="h-10 w-10 rounded-full bg-white text-primary flex items-center justify-center mb-2 shadow-lg group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined">qr_code_scanner</span>
                  </div>
                  <span className="text-xs font-semibold">Scan</span>
                </button>
              </div>
            </div>
          </section>

          <div className="grid grid-cols-12 gap-6">
            {/* My Pockets */}
            <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-display font-bold text-text-light dark:text-text-dark">My Pockets</h3>
                <Link to="/create-pocket" className="text-primary hover:text-blue-700 text-sm font-semibold transition-colors flex items-center gap-1">
                  <span className="material-symbols-outlined text-[18px]">add</span> Create
                </Link>
              </div>
              <div className="space-y-4">
                <div className="bg-white dark:bg-card-dark p-6 rounded-[1.5rem] shadow-card hover:shadow-lg transition-all border border-gray-100 dark:border-gray-800 group cursor-pointer">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined">account_balance_wallet</span>
                    </div>
                    <span className="material-symbols-outlined text-gray-300 group-hover:text-primary transition-colors">more_horiz</span>
                  </div>
                  <p className="text-subtext-light dark:text-subtext-dark text-xs font-semibold uppercase tracking-wider mb-1">Main Wallet</p>
                  <h4 className="text-xl font-bold font-display text-text-light dark:text-white">206.012.500 <span className="text-sm font-normal text-subtext-light">đ</span></h4>
                  <div className="mt-4 w-full bg-gray-100 dark:bg-gray-700 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-primary w-[70%] h-full rounded-full"></div>
                  </div>
                </div>
                <div className="bg-white dark:bg-card-dark p-6 rounded-[1.5rem] shadow-card hover:shadow-lg transition-all border border-gray-100 dark:border-gray-800 group cursor-pointer">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 bg-orange-50 dark:bg-orange-900/20 rounded-2xl flex items-center justify-center text-accent">
                      <span className="material-symbols-outlined">trending_up</span>
                    </div>
                    <span className="bg-orange-100 text-accent text-[10px] font-bold px-2 py-1 rounded-lg uppercase">5% APY</span>
                  </div>
                  <p className="text-subtext-light dark:text-subtext-dark text-xs font-semibold uppercase tracking-wider mb-1">Saving Pocket</p>
                  <h4 className="text-xl font-bold font-display text-text-light dark:text-white">301.250.000 <span className="text-sm font-normal text-subtext-light">đ</span></h4>
                  <div className="mt-4 w-full bg-gray-100 dark:bg-gray-700 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-accent w-[45%] h-full rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Allocation */}
            <div className="col-span-12 lg:col-span-4 flex flex-col">
              <h3 className="text-xl font-display font-bold text-text-light dark:text-text-dark mb-6">Asset Allocation</h3>
              <div className="bg-white dark:bg-card-dark p-8 rounded-[2rem] shadow-soft border border-gray-100 dark:border-gray-800 flex-1 flex flex-col items-center justify-center">
                <div className="relative w-64 h-64 mb-8">
                  <svg className="transform -rotate-90 w-full h-full" viewBox="0 0 100 100">
                    <circle className="text-gray-100 dark:text-gray-800" cx="50" cy="50" fill="none" r="40" stroke="currentColor" strokeWidth="8"></circle>
                    <circle className="text-primary hover:brightness-110 transition-all cursor-pointer" cx="50" cy="50" fill="none" r="40" stroke="currentColor" strokeDasharray="150 251" strokeLinecap="round" strokeWidth="8"></circle>
                    <circle className="text-accent hover:brightness-110 transition-all cursor-pointer" cx="50" cy="50" fill="none" r="40" stroke="currentColor" strokeDasharray="70 251" strokeDashoffset="-160" strokeLinecap="round" strokeWidth="8"></circle>
                    <circle className="text-cyan-400 hover:brightness-110 transition-all cursor-pointer" cx="50" cy="50" fill="none" r="40" stroke="currentColor" strokeDasharray="20 251" strokeDashoffset="-240" strokeLinecap="round" strokeWidth="8"></circle>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-sm text-subtext-light dark:text-subtext-dark font-medium uppercase tracking-wider mb-1">Total Assets</span>
                    <span className="text-2xl font-bold text-text-light dark:text-text-dark">100%</span>
                  </div>
                </div>
                <div className="w-full space-y-4">
                  <div className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <span className="w-3 h-3 rounded-full bg-primary ring-4 ring-blue-50 dark:ring-blue-900/20"></span>
                      <span className="text-sm font-semibold text-text-light dark:text-text-dark">Savings</span>
                    </div>
                    <span className="font-bold text-sm">60%</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <span className="w-3 h-3 rounded-full bg-accent ring-4 ring-orange-50 dark:ring-orange-900/20"></span>
                      <span className="text-sm font-semibold text-text-light dark:text-text-dark">Investments</span>
                    </div>
                    <span className="font-bold text-sm">30%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="col-span-12 lg:col-span-4 flex flex-col">
              <h3 className="text-xl font-display font-bold text-text-light dark:text-text-dark mb-6">Recent Activity</h3>
              <div className="bg-white dark:bg-card-dark rounded-[2rem] shadow-soft border border-gray-100 dark:border-gray-800 flex-1 overflow-hidden flex flex-col">
                <div className="p-4 border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/20">
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span className="material-symbols-outlined text-gray-400 text-lg">search</span>
                    </span>
                    <input className="block w-full pl-10 pr-3 py-2 border-none rounded-xl bg-white dark:bg-card-dark text-sm placeholder-gray-400 focus:ring-2 focus:ring-primary shadow-sm" placeholder="Search..." type="text"/>
                  </div>
                </div>
                <div className="overflow-y-auto custom-scrollbar p-2 flex-1 max-h-[400px]">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-gray-800/50 rounded-2xl transition-all cursor-pointer group">
                      <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-xl bg-red-50 dark:bg-red-900/20 flex items-center justify-center text-red-500 group-hover:bg-white group-hover:shadow-sm transition-all">
                          <span className="material-symbols-outlined text-[20px]">movie</span>
                        </div>
                        <div>
                          <p className="text-sm font-bold text-text-light dark:text-text-dark">Entertainment</p>
                          <p className="text-[11px] text-subtext-light dark:text-subtext-dark">Today, 09:41 AM</p>
                        </div>
                      </div>
                      <p className="text-sm font-bold text-text-light dark:text-text-dark">- 260.000 đ</p>
                    </div>
                    <div className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-gray-800/50 rounded-2xl transition-all cursor-pointer group">
                      <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-white group-hover:shadow-sm transition-all">
                          <span className="material-symbols-outlined text-[20px]">add_card</span>
                        </div>
                        <div>
                          <p className="text-sm font-bold text-text-light dark:text-text-dark">Top Up</p>
                          <p className="text-[11px] text-subtext-light dark:text-subtext-dark">Yesterday, 4:20 PM</p>
                        </div>
                      </div>
                      <p className="text-sm font-bold text-primary">+ 5.000.000 đ</p>
                    </div>
                  </div>
                </div>
                <div className="p-3 border-t border-gray-100 dark:border-gray-800 text-center">
                  <button className="text-xs font-bold text-primary hover:text-blue-700 transition-colors uppercase tracking-wide">View Full History</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
);

export default DashboardDesktop;
