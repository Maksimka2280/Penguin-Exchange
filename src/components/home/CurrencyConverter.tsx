'use client';

import { useCurrencyConverter } from '@/hooks/home/useCurrencyConverter';
import { useTetherUsdRate } from '@/hooks/home/useTetherUsdRate';
import { ConverterActions } from './ConverterActions';
import { ConverterFields } from './ConverterFields';
import { useLanguage } from '@/shared/i18n/LanguageProvider';

export function CurrencyConverter() {
  const converter = useCurrencyConverter();
  const tetherRate = useTetherUsdRate();
  const { t } = useLanguage();

  return (
    <>
      <div className="flex justify-between w-full max-w-[1000px] pl-[270px] text-[20px] pt-[20px] pb-[15px] hidden xl:flex">
        <p className="font-light text-[#999999]">{t('send')}</p>
        <p className="font-light text-[#999999]">{t('receive')}</p>
      </div>
      <ConverterFields {...converter} />
      <ConverterActions {...tetherRate} rate={tetherRate.rate} />
    </>
  );
}
