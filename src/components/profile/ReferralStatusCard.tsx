'use client';

import { Referals } from '@/components/shared/referals/referals';
import { useLanguage } from '@/shared/i18n/LanguageProvider';

export function ReferralStatusCard({ onOpen }: { onOpen: () => void }) {
  const { t } = useLanguage();
  return (
    <div
      className="h-full min-h-[325px] border rounded-[28px] sm:rounded-[40px] lg:rounded-[55px] backdrop-blur-[112.2px] px-4 sm:px-[20px] py-4 sm:py-[20px]"
      style={{ borderColor: '#383838', backgroundColor: 'rgba(255,255,255,0.05)' }}
    >
      <div className="flex flex-col sm:flex-row w-full gap-4 sm:gap-[30px]">
        <div className="w-full sm:w-[180px] lg:w-[220px] sm:shrink-0 min-h-[76px] sm:min-h-[280px] flex sm:justify-center sm:items-center bg-[#303030] rounded-[24px] sm:rounded-[35px] px-4 sm:px-0">
          <div className="flex flex-col justify-center items-center">
            <p className="text-white text-[25px] hidden sm:block">{t('yourStatus')}</p>
            <p className="text-white sm:text-[40px] lg:text-[57px] text-[24px] sm:text-center">{t('platinum')}</p>
          </div>
          <img
            src="/icon/note-2.svg"
            alt="note icon"
            className="h-6 sm:h-12 ml-auto sm:ml-0 block sm:hidden"
          />
        </div>
        <div className="w-full min-w-0">
        <div className="flex items-center sm:items-end justify-between gap-2">
            <div>
              <p className="text-white text-[18px] sm:text-[25px]">{t('yourReferrals')}</p>
              <p className="text-[#FFFFFFB2] text-[12px] sm:text-[15px]">
                {t('invitedFriends')}
              </p>
            </div>
            <img
              src="/icon/arrow-treck.svg"
              alt=""
              className="pb-1 pr-2 hidden sm:block cursor-pointer transition-transform duration-200 hover:translate-x-1"
              onClick={onOpen}
            />
          </div>
          <div className="mt-3 flex flex-col gap-2 sm:gap-4">
            <Referals />
            <Referals />
            <Referals />
          </div>
        </div>
      </div>
    </div>
  );
}
