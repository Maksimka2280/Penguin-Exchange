import { httpClient } from './httpClient';
import { fetchTetherUsdRate } from './stablecoinApi';

const USD_EXCHANGE_RATES_URL = 'https://open.er-api.com/v6/latest/USD';

async function fetchUsdExchangeRates(): Promise<Record<string, number>> {
  const response = await httpClient.get<FiatExchangeRatesResponse>(USD_EXCHANGE_RATES_URL);
  return response.data.rates;
}

export async function fetchExchangeRate(
  sendCurrency: string,
  receiveCurrency: string,
): Promise<number | null> {
  const baseCurrency = sendCurrency.trim().toUpperCase();
  const quoteCurrency = receiveCurrency.trim().toUpperCase();
  const needsTetherPrice = baseCurrency === 'USDT' || quoteCurrency === 'USDT';

  const [usdExchangeRates, tetherUsdPrice] = await Promise.all([
    fetchUsdExchangeRates(),
    needsTetherPrice ? fetchTetherUsdRate() : Promise.resolve(1),
  ]);
  const getCurrencyValueInUsd = (currency: string): number | null => {
    if (currency === 'USD') {
      return 1;
    }

    if (currency === 'USDT') {
      return tetherUsdPrice;
    }

    const usdToCurrency = usdExchangeRates[currency];
    return usdToCurrency && usdToCurrency > 0 ? 1 / usdToCurrency : null;
  };
  const baseValueInUsd = getCurrencyValueInUsd(baseCurrency);
  const quoteValueInUsd = getCurrencyValueInUsd(quoteCurrency);

  if (baseValueInUsd === null || quoteValueInUsd === null) {
    return null;
  }

  return baseValueInUsd / quoteValueInUsd;
}
