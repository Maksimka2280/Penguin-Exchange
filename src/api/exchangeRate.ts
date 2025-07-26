// utils/marketData.ts
import axios from 'axios';

export type MarketItem = {
  name: string;
  price: string;
  change: number;
};

export const fetchMarketData = async (
  pairs: { symbol: string; label: string }[],
): Promise<MarketItem[]> => {
  const results: MarketItem[] = [];

  await Promise.all(
    pairs.map(async ({ symbol, label }) => {
      try {
        const res = await axios.get<BinanceTickerResponse>(
          'https://api.binance.com/api/v3/ticker/24hr',
          {
            params: { symbol },
          },
        );

        const price = res.data?.lastPrice;
        const change = res.data?.priceChangePercent;

        if (price && change !== undefined) {
          results.push({
            name: label,
            price: parseFloat(price).toFixed(4),
            change: parseFloat(change),
          });
        }
      } catch (e) {
        console.warn(`Пара ${symbol} не найдена или ошибка`, e);
      }
    }),
  );

  const uahPair = results.find(r => r.name === 'UAH / USDT');
  if (!uahPair) {
    try {
      const fiatRes = await axios.get<FiatExchangeRatesResponse>(
        'https://open.er-api.com/v6/latest/USD',
      );
      const usdToUah = fiatRes.data.rates.UAH;

      if (usdToUah) {
        const usdtUsdObj = results.find(r => r.name === 'USD / USDT');
        const usdtToUsd = usdtUsdObj ? parseFloat(usdtUsdObj.price) : 1;

        const price = (usdtToUsd * usdToUah).toFixed(4);
        results.push({
          name: 'UAH / USDT (через USD)',
          price,
          change: 0,
        });
      }
    } catch (err) {
      console.warn('Ошибка получения курса USD → UAH', err);
    }
  }

  return results;
};
