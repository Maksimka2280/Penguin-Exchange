'use client';

import { useLanguage } from '@/shared/i18n/LanguageProvider';

export const Referals = () => {
  const { t } = useLanguage();
  return (
    <div className="max-w-[465px] w-full min-h-[56px] sm:h-[60px] rounded-[28px] sm:rounded-[55px] bg-white/10 backdrop-blur-[121px] border border-[#383838] flex items-center pr-3 sm:pr-6 pl-2 transition-colors duration-200 hover:bg-white/[0.14]">
      <div className="flex items-center gap-2 sm:gap-4 w-full min-w-0">
        <div className="flex items-center gap-2 sm:gap-4 min-w-0">
          <img src="/img/image.png" alt={t('profileName')} className="h-10 sm:h-12 shrink-0 rounded-full" />
          <p className="text-white sm:text-[25px] text-[15px] truncate">{t('profileName')}</p>
        </div>
        <p className="font-light text-[11px] sm:text-[15px] text-white ml-auto mt-1 whitespace-nowrap">
          999,999,999.00
        </p>
      </div>
    </div>
  );
};
