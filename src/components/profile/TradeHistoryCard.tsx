'use client';

import { Trade } from '@/components/shared/Tradecomp/Tradecomp';
import { useLanguage } from '@/shared/i18n/LanguageProvider';

export function TradeHistoryCard({ onOpen }: { onOpen: () => void }) {
  const { t } = useLanguage();
  return (
    <div
      className="h-full min-h-[350px] border rounded-[28px] sm:rounded-[40px] lg:rounded-[55px] backdrop-blur-[112.2px] px-4 sm:px-[20px] py-4 sm:py-[20px] overflow-hidden"
      style={{ borderColor: '#383838', backgroundColor: 'rgba(255,255,255,0.05)' }}
    >
      <div className="flex items-end justify-between w-full sm:pl-4">
        <div className="flex flex-col gap-0">
          <p className="sm:text-[25px] text-[20px] text-white">{t('exchangeHistory')}</p>
          <p className="text-[#FFFFFFB2] sm:text-[15px] text-[12px]">
            {t('recentExchanges')}
          </p>
        </div>
        <img
          src="/icon/arrow-treck.svg"
          alt=""
          className="pb-2 sm:pb-6 pr-2 hidden sm:block cursor-pointer transition-transform duration-200 hover:translate-x-1"
          onClick={onOpen}
        />
      </div>
      <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2 2xl:grid 2xl:grid-cols-3 2xl:gap-6 2xl:overflow-visible 2xl:pb-0 mt-4 sm:mt-[20px]">
        <div className="w-[85%] min-w-[260px] max-w-[410px] shrink-0 snap-start 2xl:w-auto 2xl:min-w-0 2xl:max-w-none">
          <Trade />
        </div>
        <div className="w-[85%] min-w-[260px] max-w-[410px] shrink-0 snap-start 2xl:w-auto 2xl:min-w-0 2xl:max-w-none">
          <Trade />
        </div>
        <div className="w-[85%] min-w-[260px] max-w-[410px] shrink-0 snap-start 2xl:w-auto 2xl:min-w-0 2xl:max-w-none">
          <Trade />
        </div>
      </div>
    </div>
  );
}
