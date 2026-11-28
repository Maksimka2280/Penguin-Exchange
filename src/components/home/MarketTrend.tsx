'use client';

import { useMarketTrend } from '@/hooks/home/useMarketTrend';
import { MarketTrendTable } from './MarketTrendTable';
import { useLanguage } from '@/shared/i18n/LanguageProvider';

export function MarketTrend() {
  const marketItems = useMarketTrend();
  const { t } = useLanguage();

  return (
    <div
      className="w-full h-[480px] rounded-[55px] px-[40px] sm:pt-[25px] mt-[80px] bg-transparent border-none lg:bg-[#16161673] lg:border"
      style={{
        borderImageSource:
          'linear-gradient(90.68deg, #383838 -0.95%, rgba(56, 56, 56, 0) 43.07%), linear-gradient(89.41deg, rgba(56, 56, 56, 0) 57.17%, #383838 101.31%)',
        borderImageSlice: 1,
      }}
    >
      <div className="flex justify-center sm:justify-between items-center">
        <h2 className="sm:text-[57px] text-[30px] text-white whitespace-nowrap">{t('marketTrend')}</h2>
        <a
          href="#calc"
          className="relative inline-block text-white text-[20px] font-sans font-light hidden sm:inline-block"
        >
          {t('orderExchange')}
          <span className="absolute left-0 -bottom-1 w-full border-b border-dashed border-white/50" />
        </a>
      </div>
      <MarketTrendTable items={marketItems} />
    </div>
  );
}
