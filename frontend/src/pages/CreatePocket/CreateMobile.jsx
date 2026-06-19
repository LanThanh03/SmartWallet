import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const CategoryButton = ({ icon, label, active, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className={`flex-shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-full border-2 transition-all shadow-sm font-medium text-sm ${
      active
        ? 'bg-primary/10 border-primary text-primary font-semibold'
        : 'bg-white dark:bg-card-dark border-gray-200 dark:border-gray-700 text-subtext-light dark:text-subtext-dark hover:border-primary/50 hover:text-primary'
    }`}
  >
    <span className="material-symbols-outlined text-[18px]">{icon}</span>
    {label}
  </button>
);

const CreateMobile = () => {
  const [pocketName, setPocketName] = useState('');
  const [category, setCategory] = useState('Personal');
  const [limit, setLimit] = useState('');
  const [isEarning, setIsEarning] = useState(false);
  const navigate = useNavigate();

  const formatNumber = (value) => {
    if (!value) return '';
    const number = value.replace(/[^0-9]/g, '');
    return new Intl.NumberFormat('en-US').format(number);
  };

  const handleLimitChange = (e) => {
    const rawValue = e.target.value;
    setLimit(formatNumber(rawValue));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!pocketName.trim()) {
      alert("Vui lòng nhập tên Pocket!");
      return;
    }
    const pocketData = {
      name: pocketName,
      category: category,
      limit: limit || "0",
      is_earning_enabled: isEarning
    };
    try {
      const response = await fetch('http://localhost:8000/api/pockets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(pocketData),
      });
      if (response.ok) navigate('/');
      else {
        const error = await response.json();
        alert("Lỗi từ server: " + error.detail);
      }
    } catch (err) {
      alert("Không thể kết nối tới Backend!");
    }
  };

  const categories = [
    { icon: 'person', label: 'Personal' },
    { icon: 'savings', label: 'Saving' },
    { icon: 'shopping_bag', label: 'Shopping' },
    { icon: 'receipt_long', label: 'Bills' },
    { icon: 'flight', label: 'Travel' },
    { icon: 'school', label: 'Education' },
  ];

  return (
    <div className="bg-background-light dark:bg-background-dark font-body antialiased transition-colors duration-200 min-h-screen text-text-light dark:text-text-dark text-left">
      <header className="sticky top-0 z-50 bg-white/90 dark:bg-card-dark/95 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 shadow-sm text-left">
        <div className="px-6 py-4 flex items-center justify-between text-left">
          <Link to="/" className="p-2 -ml-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-text-light dark:text-text-dark transition-colors">
            <span className="material-symbols-outlined text-[24px]">arrow_back</span>
          </Link>
          <h1 className="text-lg font-display font-bold text-center flex-1 pr-8">Create Pocket</h1>
          <button className="p-2 -mr-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-text-light dark:text-text-dark transition-colors">
            <span className="material-symbols-outlined text-[24px]">help</span>
          </button>
        </div>
      </header>

      <main className="px-6 pt-6 pb-12">
        <div className="relative w-full h-48 rounded-3xl overflow-hidden mb-8 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 flex items-center justify-center border border-blue-100 dark:border-blue-800/50 shadow-soft">
          <div className="text-center p-6 relative z-10 text-left">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white dark:bg-card-dark shadow-md mb-3 text-primary">
              <span className="material-symbols-outlined text-4xl">savings</span>
            </div>
            <h2 className="text-sm font-semibold text-primary mb-1 text-left">Smart Savings</h2>
            <p className="text-xs text-subtext-light dark:text-subtext-dark max-w-[200px] mx-auto leading-relaxed text-left text-left">
              Allocate funds into pockets to control expenses and stay on budget.
            </p>
          </div>
        </div>

        <form className="space-y-6 text-left" onSubmit={handleSubmit}>
          <div className="space-y-2 text-left">
            <label className="text-sm font-semibold text-text-light dark:text-text-dark ml-1 text-left" htmlFor="pocketName">
              Pocket Name <span className="text-red-500">*</span>
            </label>
            <input
              className="w-full px-5 py-4 bg-white dark:bg-card-dark border border-gray-200 dark:border-gray-700 rounded-2xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all shadow-sm group-hover:shadow-md text-base placeholder:text-gray-400 dark:placeholder:text-gray-600 font-medium text-left"
              id="pocketName"
              placeholder="e.g. Dream Vacation"
              type="text"
              value={pocketName}
              onChange={(e) => setPocketName(e.target.value)}
              maxLength={60}
            />
          </div>

          <div className="space-y-3 text-left">
            <label className="text-sm font-semibold text-text-light dark:text-text-dark ml-1 text-left">Category</label>
            <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 text-left">
              {categories.map((cat) => (
                <CategoryButton
                  key={cat.label}
                  icon={cat.icon}
                  label={cat.label}
                  active={category === cat.label}
                  onClick={() => setCategory(cat.label)}
                />
              ))}
            </div>
          </div>

          <div className="space-y-2 text-left">
            <label className="text-sm font-semibold text-text-light dark:text-text-dark ml-1 text-left" htmlFor="spendingLimit">
              Spending Limit
            </label>
            <div className="relative group text-left">
              <input
                className="w-full pl-5 pr-12 py-4 bg-white dark:bg-card-dark border border-gray-200 dark:border-gray-700 rounded-2xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all shadow-sm group-hover:shadow-md text-lg font-display font-bold tracking-wide text-primary placeholder:text-gray-300 dark:placeholder:text-gray-600 text-left"
                id="spendingLimit"
                placeholder="0"
                type="text"
                value={limit}
                onChange={handleLimitChange}
              />
              <span className="absolute right-5 top-1/2 -translate-y-1/2 text-subtext-light dark:text-subtext-dark font-semibold text-left">đ</span>
            </div>
          </div>

          <div className="bg-white dark:bg-card-dark rounded-2xl p-4 border border-dashed border-primary/30 shadow-sm mt-4 text-left">
            <div className="flex items-start justify-between gap-4 text-left">
              <div className="flex gap-3 text-left">
                <div className="h-10 w-10 rounded-full bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center text-accent flex-shrink-0 text-left">
                  <span className="material-symbols-outlined text-[20px]">trending_up</span>
                </div>
                <div className="text-left">
                  <h3 className="text-sm font-bold text-text-light dark:text-text-dark text-left">Earn Interest 4% APY</h3>
                  <p className="text-xs text-subtext-light dark:text-subtext-dark mt-1 leading-snug text-left text-left">
                    Automatically move idle money to a high-yield savings account linked to this pocket.{' '}
                    <a className="text-primary font-semibold hover:underline" href="#">Learn more</a>
                  </p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer mt-1 text-left">
                <input 
                  className="sr-only peer" 
                  type="checkbox" 
                  checked={isEarning}
                  onChange={(e) => setIsEarning(e.target.checked)}
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary text-left"></div>
              </label>
            </div>
          </div>

          <div className="pt-8 space-y-4 text-left">
            <button 
              type="submit"
              className="w-full bg-primary hover:bg-blue-700 text-white font-display font-bold py-4 rounded-2xl shadow-lg shadow-blue-500/30 transition-all transform active:scale-[0.98] text-lg text-left"
            >
              Create Pocket
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default CreateMobile;
