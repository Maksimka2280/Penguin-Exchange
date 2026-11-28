'use client';

import { useLanguage } from '@/shared/i18n/LanguageProvider';

export function StatisticCards() {
  const { t } = useLanguage();
  return (
    <div className="flex flex-wrap lg:flex-nowrap gap-[30px] mt-[50px]">
      <div className="w-full sm:h-[345px] h-[235px] bg-[#0f0f0f] backdrop-blur-md bg-no-repeat bg-center bg-cover rounded-[55px] sm:px-[40px] sm:pt-[40px] px-[30px] pt-[30px]">
        <p className="text-[#7e7e7e] !font-light sm:text-[20px] text-[11px]">{t('worksWith')}</p>
        <h3 className="text-white sm:text-[52px] text-[30px]">BINANCE P2P</h3>
        <img src="/img/binance-p2p.svg" alt="" className="mt-[10px]" />
      </div>
      <div className="w-full h-[275px] sm:h-[345px] bg-[#0f0f0f] backdrop-blur-md bg-no-repeat bg-center bg-cover rounded-[55px] sm:pt-[40px] pt-[30px]">
        <p className="text-[#7e7e7e] !font-light sm:text-[20px] text-[11px] px-[40px] whitespace-nowrap">
          {t('successfulExchanges')}
        </p>
        <h3 className="text-white sm:text-[52px] text-[30px] px-[40px]">{t('moreThan')}</h3>
        <img
          src="/img/trade-crypto.svg"
          alt=""
          className="mt-[15px] sm:mt-[10px] block mx-auto"
        />
      </div>
      <div className="w-full h-[275px] sm:h-[345px] bg-[#0f0f0f] backdrop-blur-md bg-no-repeat bg-center bg-cover rounded-[55px] sm:px-[40px] sm:pt-[40px] px-[30px] pt-[30px]">
        <p className="text-[#7e7e7e] !font-light sm:text-[20px] text-[11px] whitespace-nowrap">
          {t('averageDealTime')}
        </p>
        <h3 className="text-white sm:text-[52px] text-[30px]">{t('minutes15')}</h3>
        <img src="/img/end-ordder.png" alt="" className="mt-[20px]" />
      </div>
    </div>
  );
}
