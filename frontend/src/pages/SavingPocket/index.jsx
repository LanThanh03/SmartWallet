import React, { useState, useEffect, useContext } from 'react';
import { ViewContext } from '../../App';
import SavingMobile from './SavingMobile';
import SavingDesktop from './SavingDesktop';

const SavingPocket = () => {
  const { forceMobile } = useContext(ViewContext);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024 || forceMobile);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024 || forceMobile);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [forceMobile]);

  if (forceMobile) return (
    <div className="absolute inset-0 w-full h-full overflow-y-auto no-scrollbar">
      <SavingMobile />
    </div>
  );

  return isMobile ? (
    <div className="absolute inset-0 w-full h-full overflow-y-auto no-scrollbar">
      <SavingMobile />
    </div>
  ) : <SavingDesktop />;
};

export default SavingPocket;
