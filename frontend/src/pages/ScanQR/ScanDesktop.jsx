import React from 'react';
import { Link } from 'react-router-dom';

const ScanDesktop = () => {
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-display font-bold mb-4">QR Scanner (Desktop Version)</h1>
        <p className="text-subtext-light mb-8">Vui lòng sử dụng thiết bị di động hoặc bản giả lập mobile để quét mã.</p>
        <Link to="/" className="text-primary hover:underline">Quay lại Dashboard</Link>
      </div>
    </div>
  );
};

export default ScanDesktop;
