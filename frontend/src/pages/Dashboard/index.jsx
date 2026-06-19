import React, { useState, useEffect, useContext } from 'react';
import { ViewContext } from '../../App'; // Thầy Mark: Nhập tín hiệu giả lập
import DashboardDesktop from './DashboardDesktop';
import DashboardMobile from './DashboardMobile';

const Dashboard = () => {
  const { forceMobile } = useContext(ViewContext); // Lắng nghe tín hiệu
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768 || forceMobile);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768 || forceMobile);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [forceMobile]);

  // Ưu tiên tín hiệu forceMobile từ Wrapper
  if (forceMobile) return (
    <div className="absolute inset-0 w-full h-full overflow-y-auto no-scrollbar">
      <DashboardMobile />
    </div>
  );

  return isMobile ? (
    <div className="absolute inset-0 w-full h-full overflow-y-auto no-scrollbar">
      <DashboardMobile />
    </div>
  ) : <DashboardDesktop />;
};

export default Dashboard;
