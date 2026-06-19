import React, { useState, useEffect, useContext } from 'react';
import { ViewContext } from '../../App';
import ScanMobile from './ScanMobile';
import ScanDesktop from './ScanDesktop';

const ScanQR = () => {
  const { forceMobile } = useContext(ViewContext);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024 || forceMobile);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024 || forceMobile);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [forceMobile]);

  if (forceMobile) return <ScanMobile />;
  return isMobile ? <ScanMobile /> : <ScanDesktop />;
};

export default ScanQR;
