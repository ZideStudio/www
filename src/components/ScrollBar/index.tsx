'use client';

import { useEffect, useRef } from 'react';

export const ScrollBar = () => {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const percent = Math.min((window.scrollY / docHeight) * 100, 98);

      barRef.current?.style.setProperty('top', `${percent}%`);
      barRef.current?.style.setProperty('--p', `${percent * 100}%`);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return <div ref={barRef} className="scroll-bar z-10" />;
};
