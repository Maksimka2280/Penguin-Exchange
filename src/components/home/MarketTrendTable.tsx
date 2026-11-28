'use client';

import type { MarketItem } from '@/api/exchangeRate';
import { useLanguage } from '@/shared/i18n/LanguageProvider';

function MarketTrendRow({ item, mobile = false }: { item: MarketItem; mobile?: boolean }) {
  return (
    <div
      className={`grid grid-cols-3 items-center ${
        mobile ? 'py-0 text-[11px]' : 'py-[8px] text-[18px]'
      }`}
    >
      <div className="text-white/90">{item.name}</div>
      <div className={mobile ? 'pl-7' : 'pl-[50px]'}>{item.price}</div>
      <div className={`grid grid-cols-[1fr_auto] items-center ${mobile ? 'pl-[40px]' : ''}`}>
        <span className={item.change >= 0 ? 'text-[#26A17B]' : 'text-[#D02001]'}>
          {Math.abs(item.change).toFixed(3)}%
        </span>
        {!mobile && (
          <img
            src={item.change >= 0 ? '/icon/up-arrow.svg' : '/icon/ddown-arrow.svg'}
            alt="change-icon"
            className="w-[16px] h-[16px] mr-[7px]"
          />
        )}
      </div>
    </div>
  );
}

function MarketTrendHeading({ mobile = false }: { mobile?: boolean }) {
  const { t } = useLanguage();
  return (
    <div
      className={`grid grid-cols-3 pb-2 mb-2 text-[#535353] font-light ${
        mobile ? 'text-[11px]' : 'text-[20px]'
      }`}
    >
      <p className="font-light">{t('marketName')}</p>
      <p className={`font-light ${mobile ? 'text-center sm:text-left' : ''}`}>
        {t('marketLastPrice')}
      </p>
      <p className={`font-light ${mobile ? 'pl-[30px]' : ''}`}>{t('marketChange24h')}</p>
    </div>
  );
}

export function MarketTrendTable({ items }: { items: MarketItem[] }) {
  const midpoint = Math.ceil(items.length / 2);

  return (
    <div className="flex gap-[70px] mt-[35px] max-h-[300px] overflow-y-auto">
      <div className="w-full max-w-[650px] text-white rounded-lg text-sm">
        <div className="sm:hidden">
          <MarketTrendHeading mobile />
          {items.map(item => (
            <MarketTrendRow key={item.name} item={item} mobile />
          ))}
        </div>
        <div className="hidden sm:block">
          <MarketTrendHeading />
          {items.slice(0, midpoint).map(item => (
            <MarketTrendRow key={item.name} item={item} />
          ))}
        </div>
      </div>
      <div className="w-full max-w-[650px] text-white rounded-lg text-sm hidden sm:block">
        <MarketTrendHeading />
        {items.slice(midpoint).map(item => (
          <MarketTrendRow key={item.name} item={item} />
        ))}
      </div>
    </div>
  );
}
