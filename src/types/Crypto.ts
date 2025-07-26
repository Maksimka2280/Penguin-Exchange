// eslint-disable-next-line @typescript-eslint/no-unused-vars
interface CoinGeckoResponse {
  tether: {
    usd: number;
  };
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
interface BinancePriceResponse {
  price: string;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
interface BinanceTickerResponse {
  lastPrice: string;
  priceChangePercent: string;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
interface Pair {
  symbol: string;
  label: string;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
interface Result {
  name: string;
  price: string;
  change: number;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
interface FiatExchangeRatesResponse {
  rates: Record<string, number>;
}
