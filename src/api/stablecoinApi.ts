import { httpClient } from './httpClient';

const TETHER_USD_PRICE_URL = 'https://api.coingecko.com/api/v3/simple/price';

export async function fetchTetherUsdRate(): Promise<number> {
  const response = await httpClient.get<CoinGeckoResponse>(TETHER_USD_PRICE_URL, {
    params: {
      ids: 'tether',
      vs_currencies: 'usd',
    },
  });

  const rate = response.data.tether?.usd;
  if (!rate || !Number.isFinite(rate)) {
    throw new Error('CoinGecko did not return a valid USDT/USD rate');
  }

  return rate;
}
