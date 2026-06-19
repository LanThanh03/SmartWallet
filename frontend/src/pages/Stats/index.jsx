import React, { useState, useEffect, useContext } from 'react';
import { ViewContext } from '../../App';
import StatsMobile from './StatsMobile';

const Stats = () => {
  const { forceMobile } = useContext(ViewContext);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024 || forceMobile);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024 || forceMobile);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [forceMobile]);

  // Hiện tại trang Stats chưa có bản Desktop, nên luôn trả về bản Mobile trong khung iPhone
  return <StatsMobile />;
};

export default Stats;
