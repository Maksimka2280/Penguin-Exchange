'use client';

import { useLanguage } from '@/shared/i18n/LanguageProvider';

export const Trade = () => {
  const { t } = useLanguage();
  return (
    <>
      <div className="bg-[#303030] h-[230px] rounded-[35px] max-w-[410px] w-full px-[15px] py-[15px]">
        <div className="flex flex-col gap-[10px]">
          <div className="bg-black rounded-[25px] px-6 h-[83px] w-full flex flex-col justify-center">
            <p className="text-[#A3A3A3] text-[15px] font-light">{t('gave')}</p>
            <div className="flex items-end justify-between  gap-6">
              <p className="text-white text-[20px] ">1,000,000.00</p>
              <span className="text-[#5C5C5C] text-[15px] pb-1">USDT</span>
            </div>
          </div>
          <div className="bg-white rounded-[25px] px-6 h-[83px] w-full flex flex-col justify-center">
            <p className="text-[#A3A3A3] text-[15px] font-light">{t('received')}</p>
            <div className="flex justify-between items-end gap-6">
              <p className="text-black text-[20px] ">1,000,000.00</p>
              <span className="text-[#5C5C5C] text-[15px] pb-1">USDT</span>
            </div>
          </div>
          <p className="text-[#FFFFFFB2] font-light text-[15px] text-center">10.10.2025 14:59:00</p>
        </div>
      </div>
    </>
  );
};
