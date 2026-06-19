import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react'; // Thầy Mark: Thêm thư viện vẽ QR

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard'); // Thầy Mark: Mặc định vào Dashboard
  const [pockets, setPockets] = useState([]);
  const [merchants, setMerchants] = useState([]);
  const [newMerchant, setNewMerchant] = useState({ name: '', category: 'Cafe', address: '' });
  const [systemFund, setSystemFund] = useState(null); // Thầy Mark: Lưu thông tin Ví Tổng thật
  
  // State quản lý hiển thị QR
  const [showQRModal, setShowQRModal] = useState(false);
  const [selectedMerchant, setSelectedMerchant] = useState(null);

  useEffect(() => {
    fetchData();
    fetchSystemFund(); // Thầy Mark: Lấy dữ liệu Ví Tổng
  }, [activeTab]);

  const fetchData = () => {
    if (activeTab === 'dashboard') return;
    const endpoint = activeTab === 'pockets' ? 'pockets' : 'merchants';
    fetch(`http://localhost:8000/api/${endpoint}`)
      .then(res => res.json())
      .then(data => {
        if (activeTab === 'pockets') {
          // Chỉ hiển thị ví của User, lọc bỏ ví hệ thống
          setPockets(data.filter(p => !p.is_system));
        } else {
          setMerchants(data);
        }
      });
  };

  const fetchSystemFund = () => {
    fetch('http://localhost:8000/api/pockets')
      .then(res => res.json())
      .then(data => {
        const fund = data.find(p => p.is_system);
        setSystemFund(fund);
      });
  };

  const handleTopUp = (id, name) => {
    const amount = prompt(`Nhập số tiền muốn nạp cho ví: ${name}`);
    if (!amount || isNaN(amount)) return;
    fetch(`http://localhost:8000/api/admin/topup/${id}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount: parseFloat(amount) })
    }).then(res => { if (res.ok) fetchData(); });
  };

  const handleCreateMerchant = (e) => {
    e.preventDefault();
    fetch('http://localhost:8000/api/merchants', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newMerchant)
    }).then(res => {
      if (res.ok) {
        setNewMerchant({ name: '', category: 'Cafe', address: '' });
        fetchData();
      }
    });
  };

  // Thầy Mark: Hàm mở Pop-up QR
  const openQR = (merchant) => {
    setSelectedMerchant(merchant);
    setShowQRModal(true);
  };

  return (
    <div className="bg-[#F8FAFC] font-body text-text-light h-screen overflow-hidden flex relative">
      {/* Sidebar */}
      <aside className="w-64 bg-white flex flex-col justify-between h-full border-r border-slate-200 z-20 flex-shrink-0">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-10">
            <h1 className="font-display font-bold text-2xl tracking-tight text-primary">Admin Panel</h1>
          </div>
          <nav className="space-y-1.5">
            <button onClick={() => setActiveTab('dashboard')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition-all ${activeTab === 'dashboard' ? 'bg-primary/10 text-primary' : 'text-slate-500 hover:bg-slate-50'}`}>
              <span className="material-symbols-outlined text-[22px]">dashboard</span>
              Dashboard
            </button>
            <button onClick={() => setActiveTab('pockets')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition-all ${activeTab === 'pockets' ? 'bg-primary/10 text-primary' : 'text-slate-500 hover:bg-slate-50'}`}>
              <span className="material-symbols-outlined text-[22px]">account_balance_wallet</span>
              Manage Pockets
            </button>
            <button onClick={() => setActiveTab('merchants')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition-all ${activeTab === 'merchants' ? 'bg-primary/10 text-primary' : 'text-slate-500 hover:bg-slate-50'}`}>
              <span className="material-symbols-outlined text-[22px]">storefront</span>
              Merchants
            </button>
          </nav>
        </div>
        <div className="p-8">
          <Link to="/" className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-primary transition-all rounded-xl hover:bg-blue-50">
            <span className="material-symbols-outlined text-[22px]">home</span>
            Go to User App
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        <header className="px-8 py-5 bg-white border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-2xl font-display font-bold">
            {activeTab === 'dashboard' ? 'Treasury Overview' : (activeTab === 'pockets' ? 'Pocket Management' : 'Merchant Management')}
          </h2>
          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">A</div>
        </header>

        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto space-y-8">
            
            {activeTab === 'dashboard' ? (
              <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-[2rem] p-8 text-white shadow-xl relative overflow-hidden group">
                  <div className="absolute top-[-20%] right-[-10%] w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all duration-700"></div>
                  <p className="text-blue-100 text-sm font-bold uppercase tracking-widest mb-2">{systemFund?.name || 'Reserve Fund'}</p>
                  <h3 className="text-3xl font-display font-bold">
                    {systemFund ? new Intl.NumberFormat('vi-VN').format(systemFund.balance) : '0'} <span className="text-lg font-normal opacity-80">đ</span>
                  </h3>
                  <div className="mt-6 flex items-center gap-2 text-xs font-medium bg-white/10 w-fit px-3 py-1.5 rounded-full backdrop-blur-md">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                    System Healthy
                  </div>
                </div>

                <div className="bg-white rounded-[2rem] p-8 border border-gray-100 shadow-soft">
                  <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">Portfolio Assets</p>
                  <div className="space-y-3 mt-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-600">Bonds (Trái phiếu)</span>
                      <span className="text-sm font-bold text-green-500">7.2% APY</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-600">CDs (Chứng chỉ TG)</span>
                      <span className="text-sm font-bold text-blue-500">6.5% APY</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-[2rem] p-8 border border-gray-100 shadow-soft">
                  <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">Risk Management</p>
                  <div className="mt-4 flex items-center gap-4">
                    <div className="h-12 w-12 rounded-2xl bg-orange-50 flex items-center justify-center text-orange-500">
                      <span className="material-symbols-outlined">security</span>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold">Reserve Ratio</h4>
                      <p className="text-xs text-gray-500">100% Guaranteed</p>
                    </div>
                  </div>
                </div>
              </section>
            ) : activeTab === 'pockets' ? (
              <div className="bg-white rounded-3xl shadow-soft border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 border-b">
                    <tr><th className="px-8 py-5 text-xs font-bold text-gray-400">Pocket Name</th><th className="px-8 py-5 text-xs font-bold text-gray-400">Balance</th><th className="px-8 py-5 text-xs font-bold text-gray-400">Action</th></tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {pockets.map(p => (
                      <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-8 py-5 font-bold">{p.name} {p.is_main && "⭐"}</td>
                        <td className="px-8 py-5 font-display font-bold text-primary">{new Intl.NumberFormat('vi-VN').format(p.balance)} đ</td>
                        <td className="px-8 py-5"><button onClick={() => handleTopUp(p.id, p.name)} className="text-primary hover:underline font-bold">Top Up</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="bg-white p-8 rounded-3xl shadow-soft border border-gray-100">
                  <h3 className="text-lg font-bold mb-4">Add New Merchant</h3>
                  <form onSubmit={handleCreateMerchant} className="flex gap-4">
                    <input className="flex-1 px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-primary" placeholder="Merchant Name" value={newMerchant.name} onChange={e => setNewMerchant({...newMerchant, name: e.target.value})} required />
                    <select className="px-4 py-3 rounded-xl border border-gray-200" value={newMerchant.category} onChange={e => setNewMerchant({...newMerchant, category: e.target.value})}>
                      <option value="Cafe">Cafe</option><option value="Food">Food</option><option value="Shopping">Shopping</option>
                    </select>
                    <button type="submit" className="bg-primary text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all">Add Merchant</button>
                  </form>
                </div>
                <div className="bg-white rounded-3xl shadow-soft border border-gray-100 overflow-hidden">
                  <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b">
                      <tr><th className="px-8 py-5 text-xs font-bold text-gray-400">Merchant Name</th><th className="px-8 py-5 text-xs font-bold text-gray-400">Category</th><th className="px-8 py-5 text-xs font-bold text-gray-400">QR Code</th></tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {merchants.map(m => (
                        <tr key={m.id} className="hover:bg-slate-50 transition-colors">
                          <td className="px-8 py-5 font-bold">{m.name}</td>
                          <td className="px-8 py-5"><span className="px-3 py-1 bg-slate-100 rounded-full text-xs">{m.category}</span></td>
                          <td className="px-8 py-5">
                            <button 
                              onClick={() => openQR(m)}
                              className="flex items-center gap-2 bg-primary/10 hover:bg-primary text-primary hover:text-white px-4 py-2 rounded-xl transition-all font-bold"
                            >
                              <span className="material-symbols-outlined text-[20px]">qr_code_2</span>
                              Show QR
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* QR MODAL */}
      {showQRModal && selectedMerchant && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowQRModal(false)}></div>
          <div className="relative bg-white p-10 rounded-[2.5rem] shadow-2xl text-center space-y-6 animate-in zoom-in duration-300 max-w-sm w-full">
            <div>
              <h3 className="text-xl font-display font-bold text-gray-800">{selectedMerchant.name}</h3>
              <p className="text-sm text-gray-500 mt-1">Scan this code to pay</p>
            </div>
            
            <div className="bg-white p-6 rounded-3xl border-4 border-primary/10 inline-block shadow-inner">
              <QRCodeSVG 
                value={JSON.stringify({
                  type: 'PAYMENT',
                  merchantId: selectedMerchant.id,
                  name: selectedMerchant.name
                })}
                size={200}
                level="H"
                includeMargin={true}
              />
            </div>

            <div className="pt-4">
              <button 
                onClick={() => setShowQRModal(false)}
                className="w-full bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold py-3 rounded-xl transition-all"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
