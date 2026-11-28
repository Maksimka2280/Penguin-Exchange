import { httpClient } from './httpClient';

export type MarketPair = {
  symbol: string;
  label: string;
};

export type MarketItem = {
  name: string;
  price: string;
  change: number;
};

type MarketAssetId = 'tether' | 'bitcoin' | 'ethereum' | 'binancecoin' | 'solana';
type MarketRates = Record<string, number>;
type MarketResponse = Partial<Record<MarketAssetId, MarketRates>>;

const TETHER_MARKET_URL = 'https://api.coingecko.com/api/v3/simple/price';
const MARKET_ASSET_IDS: MarketAssetId[] = [
  'tether',
  'bitcoin',
  'ethereum',
  'binancecoin',
  'solana',
];
const MARKET_CURRENCIES = [
  'usd',
  'eur',
  'chf',
  'uah',
  'gbp',
  'jpy',
  'cad',
  'aud',
  'pln',
  'try',
  'cny',
  'brl',
  'inr',
  'sgd',
];
const CRYPTO_ASSET_IDS: Record<string, MarketAssetId> = {
  BTC: 'bitcoin',
  ETH: 'ethereum',
  BNB: 'binancecoin',
  SOL: 'solana',
};

function getMarketItem(pair: MarketPair, marketData: MarketResponse): MarketItem | null {
  const symbol = pair.symbol.toUpperCase();
  const quoteLength = symbol.endsWith('USDT') ? 4 : 3;
  const baseCurrency = symbol.slice(0, -quoteLength).toLowerCase();
  const quoteCurrency = symbol.slice(-quoteLength).toLowerCase();
  const isTetherBase = baseCurrency === 'usdt';
  const tetherRates = marketData.tether;
  if (!tetherRates) {
    return null;
  }

  let price: number;
  let change: number;

  if (isTetherBase) {
    const quoteCurrencyRate = tetherRates[quoteCurrency];
    const quoteCurrencyChange = tetherRates[`${quoteCurrency}_24h_change`];
    if (!quoteCurrencyRate || !Number.isFinite(quoteCurrencyChange)) {
      return null;
    }

    price = quoteCurrencyRate;
    change = quoteCurrencyChange;
  } else if (quoteCurrency === 'usdt') {
    const cryptoAssetId = CRYPTO_ASSET_IDS[symbol.slice(0, -4)];
    if (cryptoAssetId) {
      const cryptoRates = marketData[cryptoAssetId];
      const cryptoUsdPrice = cryptoRates?.usd;
      const cryptoUsdChange = cryptoRates?.usd_24h_change;
      const tetherUsdPrice = tetherRates.usd;
      const tetherUsdChange = tetherRates.usd_24h_change;

      if (
        !cryptoUsdPrice ||
        !tetherUsdPrice ||
        cryptoUsdChange === undefined ||
        !Number.isFinite(cryptoUsdChange) ||
        !Number.isFinite(tetherUsdChange) ||
        cryptoUsdChange <= -100 ||
        tetherUsdChange <= -100
      ) {
        return null;
      }

      price = cryptoUsdPrice / tetherUsdPrice;
      change =
        ((1 + cryptoUsdChange / 100) / (1 + tetherUsdChange / 100) - 1) * 100;
    } else {
      const fiatPerTether = tetherRates[baseCurrency];
      const fiatChange = tetherRates[`${baseCurrency}_24h_change`];
      if (!fiatPerTether || !Number.isFinite(fiatChange) || fiatChange <= -100) {
        return null;
      }

      price = 1 / fiatPerTether;
      change = (1 / (1 + fiatChange / 100) - 1) * 100;
    }
  } else {
    return null;
  }

  return {
    name: pair.label,
    price: price.toFixed(4),
    change,
  };
}

export async function fetchMarketData(pairs: MarketPair[]): Promise<MarketItem[]> {
  const response = await httpClient.get<MarketResponse>(TETHER_MARKET_URL, {
    params: {
      ids: MARKET_ASSET_IDS.join(','),
      vs_currencies: MARKET_CURRENCIES.join(','),
      include_24hr_change: 'true',
    },
  });

  if (!response.data.tether) {
    throw new Error('CoinGecko returned no Tether market data');
  }

  return pairs
    .map(pair => getMarketItem(pair, response.data))
    .filter((item): item is MarketItem => item !== null);
}
