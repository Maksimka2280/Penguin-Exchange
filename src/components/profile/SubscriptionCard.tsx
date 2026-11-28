'use client';

import { useLanguage } from '@/shared/i18n/LanguageProvider';

export function SubscriptionCard() {
  const { t } = useLanguage();
  return (
    <div
      className="w-full h-auto xl:h-[350px] rounded-[28px] sm:rounded-[40px] xl:rounded-[55px] backdrop-blur-[112.2px] px-4 sm:px-[20px] py-4 xl:py-[6px]"
      style={{ backgroundColor: '#0164EB' }}
    >
      <div className="flex sm:flex-col justify-between sm:justify-center items-center sm:pt-[10px]">
        <p className="text-[20px] sm:text-[25px] text-white">{t('newsletter')}</p>
        <p className="text-[#FFFFFFB2]">{t('active')}</p>
      </div>
      <div className="grid grid-cols-3 sm:flex sm:flex-col gap-2 sm:gap-4 mt-3 sm:mt-[10px]">
        <div className="bg-[#3080ef] w-full h-12 sm:h-[72px] rounded-[24px] sm:rounded-[147px] border border-[#ffffff41] transition-colors duration-200 hover:bg-[#4690fb]" />
        <div className="bg-[#3080ef] w-full h-12 sm:h-[72px] rounded-[24px] sm:rounded-[147px] border border-[#ffffff41] transition-colors duration-200 hover:bg-[#4690fb]" />
        <div className="bg-[#3080ef] w-full h-12 sm:h-[72px] rounded-[24px] sm:rounded-[147px] border border-[#ffffff41] transition-colors duration-200 hover:bg-[#4690fb]" />
      </div>
    </div>
  );
}
