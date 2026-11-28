'use client';

import { CurrencyConverter } from './CurrencyConverter';
import { useLanguage } from '@/shared/i18n/LanguageProvider';

export function ExchangeCalculator() {
  const { t } = useLanguage();
  return (
    <div
      className="w-full h-[540px] rounded-[55px] bg-[#16161673] px-[20px] xl:px-[40px] pt-[25px]"
      style={{
        border: '1px solid',
        borderImageSource:
          'linear-gradient(90.68deg, #383838 -0.95%, rgba(56, 56, 56, 0) 43.07%), linear-gradient(89.41deg, rgba(56, 56, 56, 0) 57.17%, #383838 101.31%)',
        borderImageSlice: 1,
      }}
    >
      <div className="flex flex-col-reverse xl:flex-row items-center justify-between">
        <h2 className="xl:text-[57px] text-[30px] text-white">{t('navCalculator')}</h2>
        <div className="flex gap-[35px] items-center">
          <p className="text-[#FFFFFFB2] text-[20px] !font-light hidden xl:block">
            {t('calculatorInstruction')}
          </p>
          <button className="group flex justify-center items-center rotate-90 w-[45px] h-[45px] xl:w-[38px] xl:h-[38px] rounded-[32.66px] border border-[#383838] bg-white/10 backdrop-blur-[66.62px]">
            <img src="/img/Icontricutnyk.png" alt="" style={{ transform: 'rotate(-90deg)' }} />
          </button>
        </div>
      </div>
      <div className="flex justify-center">
        <div className="max-w-[1700px] w-full h-[350px] rounded-[39px] flex flex-col mt-[40px] bg-none xl:bg-[url('/img/Rectangle4805.png')] bg-cover bg-center bg-no-repeat">
          <CurrencyConverter />
        </div>
      </div>
    </div>
  );
}
