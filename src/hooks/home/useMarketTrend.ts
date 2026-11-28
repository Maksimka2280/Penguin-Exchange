'use client';

import { useEffect, useState } from 'react';
import { type MarketItem, type MarketPair, fetchMarketData } from '@/api/exchangeRate';

const marketPairs: MarketPair[] = [
  { symbol: 'USDTUSD', label: 'USD / USDT' },
  { symbol: 'EURUSDT', label: 'EUR / USDT' },
  { symbol: 'CHFUSDT', label: 'CHF / USDT' },
  { symbol: 'UAHUSDT', label: 'UAH / USDT' },
  { symbol: 'GBPUSDT', label: 'GBP / USDT' },
  { symbol: 'JPYUSDT', label: 'JPY / USDT' },
  { symbol: 'CADUSDT', label: 'CAD / USDT' },
  { symbol: 'AUDUSDT', label: 'AUD / USDT' },
  { symbol: 'PLNUSDT', label: 'PLN / USDT' },
  { symbol: 'TRYUSDT', label: 'TRY / USDT' },
  { symbol: 'CNYUSDT', label: 'CNY / USDT' },
  { symbol: 'BRLUSDT', label: 'BRL / USDT' },
  { symbol: 'INRUSDT', label: 'INR / USDT' },
  { symbol: 'SGDUSDT', label: 'SGD / USDT' },
  { symbol: 'BTCUSDT', label: 'BTC / USDT' },
  { symbol: 'ETHUSDT', label: 'ETH / USDT' },
  { symbol: 'BNBUSDT', label: 'BNB / USDT' },
  { symbol: 'SOLUSDT', label: 'SOL / USDT' },
];

export function useMarketTrend() {
  const [marketItems, setMarketItems] = useState<MarketItem[]>([]);

  useEffect(() => {
    const loadMarketData = async () => {
      try {
        setMarketItems(await fetchMarketData(marketPairs));
      } catch (error) {
        console.error('Ошибка получения данных рыночного тренда:', error);
      }
    };

    void loadMarketData();
    const interval = setInterval(loadMarketData, 60000);

    return () => clearInterval(interval);
  }, []);

  return marketItems;
}
