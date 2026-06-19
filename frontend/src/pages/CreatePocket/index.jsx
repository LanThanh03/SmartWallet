import React, { useState, useEffect, useContext } from 'react';
import { ViewContext } from '../../App';
import CreateMobile from './CreateMobile';
import CreateDesktop from './CreateDesktop';

const CreatePocket = () => {
  const { forceMobile } = useContext(ViewContext);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024 || forceMobile);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024 || forceMobile);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [forceMobile]);

  if (forceMobile) return <CreateMobile />;
  return isMobile ? <CreateMobile /> : <CreateDesktop />;
};

export default CreatePocket;
