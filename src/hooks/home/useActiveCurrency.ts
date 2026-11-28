'use client';

import { useEffect, useState } from 'react';
import { currencies } from '@/components/home/constants';

export function useActiveCurrency() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex(currentIndex => (currentIndex + 1) % currencies.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return { currencies, activeIndex };
}
