'use client';

import { useCallback, useEffect, useState } from 'react';
import { fetchTetherUsdRate } from '@/api/stablecoinApi';

export function useTetherUsdRate() {
  const [rate, setRate] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const refreshRate = useCallback(async () => {
    setLoading(true);
    try {
      const tetherRate = await fetchTetherUsdRate();
      if (tetherRate) {
        setRate(tetherRate);
      }
    } catch (error) {
      console.error('Ошибка получения курса USDT → USD:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshRate();
  }, [refreshRate]);

  return { rate, loading, refreshRate };
}
