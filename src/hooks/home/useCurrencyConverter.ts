'use client';

import { useEffect, useState } from 'react';
import { fetchExchangeRate } from '@/api/exchangeApi';

export function useCurrencyConverter() {
  const [sendCurrency, setSendCurrency] = useState('USDT');
  const [receiveCurrency, setReceiveCurrency] = useState('USDT');
  const [sendAmount, setSendAmount] = useState('');
  const [receiveAmount, setReceiveAmount] = useState('');
  const [exchangeRate, setExchangeRate] = useState<number | null>(null);

  useEffect(() => {
    const loadExchangeRate = async () => {
      if (sendCurrency === receiveCurrency) {
        setExchangeRate(1);
        return;
      }

      try {
        setExchangeRate(await fetchExchangeRate(sendCurrency, receiveCurrency));
      } catch (error) {
        console.error('Ошибка при получении курса:', error);
        setExchangeRate(null);
      }
    };

    void loadExchangeRate();
  }, [sendCurrency, receiveCurrency]);

  useEffect(() => {
    if (!exchangeRate || !sendAmount) {
      setReceiveAmount('');
      return;
    }

    const parsedAmount = parseFloat(sendAmount.replace(/,/g, ''));
    if (Number.isNaN(parsedAmount)) {
      setReceiveAmount('');
      return;
    }

    setReceiveAmount((parsedAmount * exchangeRate).toFixed(6));
  }, [sendAmount, exchangeRate]);

  const swapCurrencies = () => {
    setSendCurrency(receiveCurrency);
    setReceiveCurrency(sendCurrency);
    setSendAmount(receiveAmount);
    setReceiveAmount(sendAmount);
  };

  return {
    sendCurrency,
    setSendCurrency,
    receiveCurrency,
    setReceiveCurrency,
    sendAmount,
    setSendAmount,
    receiveAmount,
    swapCurrencies,
  };
}
