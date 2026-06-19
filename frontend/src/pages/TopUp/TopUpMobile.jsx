import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const TopUpMobile = ({ onNext, savedData }) => {
  const location = useLocation();
  const initialState = location.state || {};
  
  const lockTarget = initialState.lockTarget || false;
  const lockSource = initialState.lockSource || false;
  const isWithdrawMode = lockSource === true;

  const [pockets, setPockets] = useState([]);
  const [selectedPocketId, setSelectedPocketId] = useState(savedData?.targetId || initialState.targetId || null);
  const [selectedSourcePocketId, setSelectedSourcePocketId] = useState(savedData?.sourceId || initialState.sourceId || null);
  
  const [amount, setAmount] = useState(savedData?.amount ? new Intl.NumberFormat('en-US').format(savedData.amount) : '');
  const [fundingSource, setFundingSource] = useState(savedData?.fundingSource || initialState.fundingSource || 'external');
  const navigate = useNavigate();

  const userPockets = pockets.filter(p => p.is_system === false);
  const sourcePockets = userPockets.filter(p => p.id !== selectedPocketId);
  const currentSourcePocket = userPockets.find(p => p.id === selectedSourcePocketId);
  
  const numericAmount = parseFloat(amount.replace(/,/g, '')) || 0;
  const isOverBalance = (fundingSource === 'internal' || isWithdrawMode) && currentSourcePocket && numericAmount > currentSourcePocket.balance;
  const isButtonDisabled = !amount || amount === '0' || isOverBalance;

  useEffect(() => {
    fetch('http://localhost:8000/api/pockets')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch');
        return res.json();
      })
      .then(data => {
        const up = Array.isArray(data) ? data.filter(p => p.is_system === false) : [];
        setPockets(up);
        if (up.length > 0) {
          if (!selectedPocketId) {
            const mainWallet = up.find(p => p.is_main);
            const defaultTarget = (isWithdrawMode && mainWallet?.id === initialState.sourceId) 
              ? up.find(p => p.id !== initialState.sourceId)?.id 
              : (mainWallet?.id || up[0].id);
            setSelectedPocketId(defaultTarget);
          }
          if (!selectedSourcePocketId) {
            const defaultSource = up.find(p => p.id !== (initialState.targetId || selectedPocketId))?.id || up[0].id;
            setSelectedSourcePocketId(defaultSource);
          }
        }
      })
      .catch(err => {
        console.error("Fetch pockets error:", err);
        setPockets([]); // Ensure pockets is still an array
      });
  }, []);

  const formatNumber = (value) => {
    if (!value) return '';
    const number = value.replace(/[^0-9]/g, '');
    return new Intl.NumberFormat('en-US').format(number);
  };

  const handleAmountChange = (e) => setAmount(formatNumber(e.target.value));
  const handleQuickAmount = (val) => setAmount(new Intl.NumberFormat('en-US').format(val));

  const handleConfirmStep1 = () => {
    if (isButtonDisabled) return;
    const targetPocket = pockets.find(p => p.id === selectedPocketId);
    const sourcePocket = pockets.find(p => p.id === selectedSourcePocketId);
    onNext({
      targetId: selectedPocketId,
      targetName: isWithdrawMode && fundingSource === 'external' ? "External Bank" : (targetPocket?.name || "N/A"),
      sourceId: selectedSourcePocketId,
      sourceName: isWithdrawMode ? (sourcePocket?.name || "N/A") : (fundingSource === 'external' ? "External Bank" : (sourcePocket?.name || "N/A")),
      amount: numericAmount,
      fundingSource: fundingSource,
      mode: isWithdrawMode ? 'WITHDRAW' : 'TOPUP'
    });
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-body antialiased pb-32">
      <header className="sticky top-0 z-50 bg-white/90 dark:bg-card-dark/95 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 shadow-sm">
        <div className="px-4 py-3 flex items-center justify-between">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"><span className="material-symbols-outlined text-[24px]">arrow_back</span></button>
          <h1 className="text-lg font-display font-bold text-center flex-1">{isWithdrawMode ? 'Withdraw' : 'Top up'}</h1>
          <div className="w-10"></div>
        </div>
      </header>

      <main className="px-4 pt-6 space-y-8">
        {!isWithdrawMode && (
          <section className="space-y-3">
            <h2 className="text-sm font-bold ml-1 text-text-light dark:text-text-dark">Top up to</h2>
            <div className="overflow-x-auto no-scrollbar pb-2">
              <div className="flex gap-4">
                {userPockets.length > 0 ? (
                  userPockets.map(p => {
                    const isLocked = lockTarget && p.id !== selectedPocketId;
                    return (
                      <div key={p.id} onClick={() => !isLocked && setSelectedPocketId(p.id)} className={`snap-start flex-shrink-0 w-40 p-4 rounded-2xl relative transition-all cursor-pointer group ${selectedPocketId === p.id ? 'bg-primary/5 border-2 border-primary shadow-md' : (isLocked ? 'opacity-40 grayscale-[0.5] cursor-not-allowed border-gray-100' : 'bg-white dark:bg-card-dark border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md')}`}>
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${selectedPocketId === p.id ? 'bg-primary text-white shadow-glow' : 'bg-blue-100 dark:bg-blue-900/30 text-primary'}`}><span className="material-symbols-outlined text-[20px]">{p.is_main ? 'account_balance_wallet' : (p.category === 'Saving' ? 'savings' : 'shopping_bag')}</span></div>
                        <h3 className={`text-sm font-bold truncate ${selectedPocketId === p.id ? 'text-primary' : 'text-text-light dark:text-text-dark'}`}>{p.name}</h3>
                        <p className="text-xs text-subtext-light mt-1">{new Intl.NumberFormat('vi-VN').format(p.balance)} đ</p>
                        {selectedPocketId === p.id && <div className="absolute top-3 right-3 w-4 h-4 rounded-full bg-primary flex items-center justify-center shadow-sm"><span className="material-symbols-outlined text-white text-[10px] font-bold">check</span></div>}
                      </div>
                    );
                  })
                ) : (
                  <div className="w-full py-8 text-center bg-white dark:bg-card-dark rounded-2xl border border-dashed border-gray-200 dark:border-gray-700">
                    <p className="text-xs text-subtext-light">Loading pockets...</p>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        <section className="space-y-3">
          <label className="text-sm font-bold ml-1 text-text-light dark:text-text-dark">{isWithdrawMode ? 'Amount to withdraw' : 'Amount'}</label>
          <div className="relative group">
            <input className={`w-full pl-5 pr-12 py-4 bg-white dark:bg-card-dark border rounded-2xl focus:ring-2 outline-none transition-all text-lg font-display font-bold tracking-wide ${isOverBalance ? 'border-red-500 text-red-600' : 'border-gray-200 dark:border-gray-700 focus:ring-primary text-primary'}`} placeholder="0" type="text" value={amount} onChange={handleAmountChange} />
            <span className={`absolute right-5 top-1/2 -translate-y-1/2 font-semibold ${isOverBalance ? 'text-red-500' : 'text-subtext-light'}`}>đ</span>
          </div>
          {isOverBalance && <p className="text-[11px] text-red-500 font-bold ml-1 animate-pulse">Exceeds pocket balance ({new Intl.NumberFormat('vi-VN').format(currentSourcePocket?.balance || 0)}đ)</p>}
          <div className="flex gap-2 mt-3">{[100000, 200000, 500000].map(val => (<button key={val} onClick={() => handleQuickAmount(val)} className="px-3 py-1.5 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-xs font-semibold text-subtext-light hover:bg-primary/10 hover:text-primary transition-colors shadow-sm">{new Intl.NumberFormat('vi-VN').format(val)}</button>))}</div>
        </section>

        <section className="space-y-4">
          <h2 className="text-sm font-bold ml-1 text-text-light dark:text-text-dark">{isWithdrawMode ? 'Withdraw to' : 'Funding Source'}</h2>
          <div className="space-y-3">
            {!isWithdrawMode && (
              <label className="relative block group cursor-pointer" onClick={() => setFundingSource('external')}>
                <div className={`p-5 rounded-2xl bg-white dark:bg-card-dark border-2 transition-all flex items-center justify-between ${fundingSource === 'external' ? 'border-primary bg-primary/5 shadow-md' : 'border-gray-200 dark:border-gray-700 shadow-sm'}`}>
                  <div className="flex items-center gap-4"><div className="w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 flex items-center justify-center shrink-0"><span className="material-symbols-outlined text-[24px]">account_balance</span></div><div><h3 className="text-sm font-bold text-text-light dark:text-text-dark">External Source</h3><p className="text-xs text-subtext-light mt-0.5">Bank Transfer • Linked Card</p></div></div>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${fundingSource === 'external' ? 'border-primary bg-primary' : 'border-gray-300'}`}>{fundingSource === 'external' && <div className="w-2 h-2 bg-white rounded-full"></div>}</div>
                </div>
              </label>
            )}

            <label className="relative block group cursor-pointer" onClick={() => setFundingSource('internal')}>
              <div className={`p-5 rounded-2xl bg-white dark:bg-card-dark border-2 transition-all flex items-center justify-between ${fundingSource === 'internal' ? 'border-orange-400 bg-orange-50/50 shadow-md' : 'border-gray-200 dark:border-gray-700 shadow-sm'}`}>
                <div className="flex items-center gap-4"><div className="w-12 h-12 rounded-xl bg-orange-100 dark:bg-orange-900/30 text-orange-600 flex items-center justify-center shrink-0"><span className="material-symbols-outlined text-[24px]">{isWithdrawMode ? 'move_to_inbox' : 'move_up'}</span></div><div><h3 className="text-sm font-bold text-text-light dark:text-text-dark">{isWithdrawMode ? 'Move to other Pocket' : 'Internal Transfer'}</h3><p className="text-xs text-subtext-light mt-0.5">{isWithdrawMode ? 'Transfer to Main Wallet' : 'Transfer from other pocket'}</p></div></div>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${fundingSource === 'internal' ? 'border-orange-400 bg-orange-400' : 'border-gray-300'}`}>{fundingSource === 'internal' && <div className="w-2 h-2 bg-white rounded-full"></div>}</div>
              </div>
            </label>

            {fundingSource === 'internal' && (
              <div className="pt-2 animate-in fade-in duration-300 space-y-3">
                <p className="text-[10px] font-bold text-subtext-light uppercase tracking-widest ml-1">{isWithdrawMode ? 'Select Destination Pocket' : 'Select Source Pocket'}</p>
                <div className="overflow-x-auto no-scrollbar pb-2 pt-2">
                  <div className="flex gap-4">
                    {userPockets.length > 0 ? (
                      (isWithdrawMode ? userPockets.filter(p => p.id !== initialState.sourceId) : sourcePockets).map(sp => {
                        const isLocked = !isWithdrawMode && lockSource && sp.id !== selectedSourcePocketId;
                        const isSelected = isWithdrawMode ? sp.id === selectedPocketId : sp.id === selectedSourcePocketId;
                        return (
                          <div key={sp.id} onClick={() => !isLocked && (isWithdrawMode ? setSelectedPocketId(sp.id) : setSelectedSourcePocketId(sp.id))} className={`snap-start flex-shrink-0 w-40 p-4 rounded-2xl relative transition-all cursor-pointer group ${isSelected ? 'bg-orange-50 border-2 border-orange-400 shadow-md' : (isLocked ? 'opacity-40 grayscale-[0.5] border-gray-100' : 'bg-white dark:bg-card-dark border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md')}`}>
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${isSelected ? 'bg-orange-400 text-white shadow-glow' : 'bg-orange-100 dark:bg-orange-900/30 text-orange-600'}`}><span className="material-symbols-outlined text-[20px]">{sp.is_main ? 'account_balance_wallet' : (sp.category === 'Saving' ? 'savings' : 'shopping_bag')}</span></div>
                            <h3 className={`text-sm font-bold truncate ${isSelected ? 'text-orange-600' : 'text-text-light dark:text-text-dark'}`}>{sp.name}</h3>
                            <p className="text-xs text-subtext-light mt-1">{new Intl.NumberFormat('vi-VN').format(sp.balance)} đ</p>
                            {isSelected && <div className="absolute top-3 right-3 w-4 h-4 rounded-full bg-orange-400 flex items-center justify-center shadow-sm"><span className="material-symbols-outlined text-white text-[10px] font-bold">check</span></div>}
                          </div>
                        );
                      })
                    ) : (
                      <div className="w-full py-8 text-center bg-white dark:bg-card-dark rounded-2xl border border-dashed border-gray-200 dark:border-gray-700">
                        <p className="text-xs text-subtext-light">Loading pockets...</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      <div className="fixed bottom-0 left-0 w-full p-6 bg-white/80 dark:bg-card-dark/80 backdrop-blur-md border-t border-gray-100 dark:border-gray-800 z-40">
        <button onClick={handleConfirmStep1} disabled={isButtonDisabled} className={`w-full font-display font-bold py-4 rounded-2xl shadow-lg transition-all transform active:scale-[0.98] text-lg flex items-center justify-center gap-2 ${isButtonDisabled ? 'bg-gray-300 dark:bg-gray-700 cursor-not-allowed text-gray-500 dark:text-gray-400 shadow-none' : 'bg-primary hover:bg-blue-700 text-white shadow-blue-500/30'}`}>
          Continue
        </button>
      </div>
    </div>
  );
};

export default TopUpMobile;
