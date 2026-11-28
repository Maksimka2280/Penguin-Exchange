import { useLanguage } from '@/shared/i18n/LanguageProvider';

export function ProfileActionsCard() {
  const { t } = useLanguage();
  return (
    <div className="flex flex-col gap-4 sm:gap-[30px]">
      <div
        className="h-[160px] sm:h-[224px] border rounded-[28px] sm:rounded-[55px] backdrop-blur-[112.2px]"
        style={{ borderColor: '#383838', backgroundColor: 'rgba(255,255,255,0.05)' }}
      />
      <a
        href=""
        className="w-full h-[52px] sm:h-[70px] text-[12px] sm:text-[15px] bg-white rounded-[55px] flex gap-[18px] items-center justify-center font-light transition-all duration-300 hover:bg-gray-200 hover:scale-[1.01] active:scale-[0.99]"
      >
        {t('orderExchange')} <img src="/icon/arrow-Icon.svg" alt="" />
      </a>
    </div>
  );
}
