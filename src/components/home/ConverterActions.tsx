'use client';

import { useLanguage } from '@/shared/i18n/LanguageProvider';

type Props = {
  rate: number | null;
  loading: boolean;
  refreshRate: () => void;
};

export function ConverterActions({ rate, loading, refreshRate }: Props) {
  const { t } = useLanguage();
  return (
    <div className="flex flex-col xl:flex-row justify-center items-center xl:px-[30px] px-[15px] pt-[30px]">
      <div className="flex justify-center gap-[15px] w-full">
        <div className="relative !w-full max-w-[520px] h-[45px] xl:h-[60px] border border-[#FFFFFF4D] rounded-[55px] flex items-center">
          <img src="/icon/p2p.svg" alt="" className="ml-[10px] xl:ml-[20px] w-4 xl:w-6 xl:h-6" />
          <div className="w-full flex justify-center">
            <p className="text-white font-light text-[12px] xl:text-[20px]">
              1 USDT = <span className="font-bold">{rate ? `${rate.toFixed(4)} USD` : '...'}</span>
            </p>
          </div>
        </div>
        <button
          onClick={refreshRate}
          disabled={loading}
          className="flex justify-center items-center rounded-[55px] border border-[#FFFFFF4D] bg-transparent h-[45px] w-[170px] xl:w-[60px] xl:h-[60px] xl:bg-[#2c2c2c] hover:bg-[#3a3a3a] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <img src="/icon/repeat.svg" alt={t('refresh')} className="w-4" />
          <span className="ml-2 text-white text-[11px] xl:hidden">{t('refresh')}</span>
        </button>
      </div>
      <div className="flex justify-center gap-[13px] w-full mt-[20px] xl:mt-0">
        <div>
          <a
            href=""
            className="lg:w-[260px] lg:h-[50px] xl:h-[70px] w-[45px] h-[45px] text-[15px] text-white rounded-[55px] flex items-center justify-center font-light"
            style={{
              backdropFilter: 'blur(23.2px)',
              WebkitBackdropFilter: 'blur(23.2px)',
              backgroundColor: 'rgba(255,255,255,0.08)',
            }}
          >
            <span className="hidden lg:block">{t('support')}</span>
            <span>
              <img src="/icon/device-message.svg" alt="" className="block sm:hidden h-[15px]" />
            </span>
          </a>
        </div>
        <div>
          <a
            href=""
            className="w-[215px] lg:w-[285px] lg:h-[50px] xl:h-[70px] h-[45px] xl:text-[20px] text-[11px] lg:text-[16px] font-light text-black rounded-[55px] flex items-center justify-center bg-white tracking-wide"
          >
            {t('orderExchange')}
          </a>
        </div>
      </div>
    </div>
  );
}
