'use client';

import { CryptoVal } from '@/components/shared/modals/cryptoValuta';
import { useLanguage } from '@/shared/i18n/LanguageProvider';

type Props = {
  sendCurrency: string;
  setSendCurrency: (currency: string) => void;
  receiveCurrency: string;
  setReceiveCurrency: (currency: string) => void;
  sendAmount: string;
  setSendAmount: (amount: string) => void;
  receiveAmount: string;
  swapCurrencies: () => void;
};

export function ConverterFields({
  sendCurrency,
  setSendCurrency,
  receiveCurrency,
  setReceiveCurrency,
  sendAmount,
  setSendAmount,
  receiveAmount,
  swapCurrencies,
}: Props) {
  const { t } = useLanguage();
  return (
    <div className="flex flex-col xl:flex-row justify-center items-center gap-[40px]">
      <div className="bg-[#000000] max-w-[500px] 2xl:max-w-[690px] w-full h-[85px] xl:h-[147px] rounded-[28px] px-4 xl:px-0 xl:pl-12 flex items-center justify-between">
        <div className="flex flex-col xl:flex-row xl:items-center">
          <p className="text-[#999999] text-[12px] font-light xl:hidden mb-1">{t('send')}</p>
          <input
            type="number"
            min="0"
            step="any"
            required
            value={sendAmount}
            onChange={event => setSendAmount(event.target.value)}
            className="h-[30px] xl:h-[43px] w-full max-w-[180px] xl:max-w-[330px] text-white text-[30px] xl:text-[45px] font-medium bg-transparent xl:bg-[#000000] focus:outline-none focus:border-none appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none placeholder-white"
            placeholder="1,000,000.00"
          />
        </div>
        <div className="pr-0 xl:pr-[80px]">
          <CryptoVal selected={sendCurrency} onChange={setSendCurrency} chevronColor="white" />
        </div>
      </div>
      <button
        className="xl:w-[95px] xl:h-[95px] w-[20px] h-[20px] mt-[10px] xl:mt-0 xl:bg-[#222222] absolute rounded-[55px] flex justify-center items-center"
        onClick={swapCurrencies}
      >
        <img src="/img/arrow-swap-horizontal.svg" alt="" />
      </button>
      <div className="bg-white max-w-[500px] 2xl:max-w-[690px] w-full h-[85px] xl:h-[147px] rounded-[28px] px-4 xl:px-12 flex items-center justify-between">
        <div className="flex flex-col xl:flex-row xl:items-center">
          <p className="text-[#999999] text-[12px] font-light xl:hidden mb-1">{t('receive')}</p>
          <input
            type="number"
            value={receiveAmount}
            readOnly
            className="h-[30px] xl:h-[43px] w-full max-w-[180px] xl:max-w-[330px] text-black text-[30px] xl:text-[45px] font-medium bg-transparent xl:bg-white focus:outline-none focus:border-none appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none placeholder-black"
            placeholder="1,000,000.00"
          />
        </div>
        <CryptoVal selected={receiveCurrency} onChange={setReceiveCurrency} chevronColor="black" />
      </div>
    </div>
  );
}
