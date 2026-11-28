'use client';

import { useLanguage } from '@/shared/i18n/LanguageProvider';

export const ReferalsModal = () => {
  const { t } = useLanguage();
  return (
    <>
      <div className="bg-[#303030] h-[326px] rounded-[55px] max-w-[305px] w-full py-[30px]">
        <div className="">
          <div className="flex  items-center text-white gap-[20px] px-[30px] ">
            <div className=" rounded-[55px] border border-[#383838] !bg-white bg-opacity-0 backdrop-blur-[112.2px] flex items-center justify-center">
              <button>
                <img src="/img/image.png" alt={t('profileName')} className="h-[74px]" />
              </button>
            </div>
            <div className="leading-none">
              <p className="text-[35px]  m-0 p-0">{t('profileName')}</p>
              <p className="text-[20px] font-[300] m-0 p-0">{t('profileCity')}</p>
            </div>
          </div>
          <div className="mt-[20px] px-[15px] ">
            <div className="pl-[15px]">
              <p className="text-[#dddddd] text-[15px]">{t('exchangedAlready')}</p>
              <p className="text-[25px] text-[#FFFFFF] pt-[6px]">999,999,999.00</p>
            </div>
            <div className="w-full   h-[100px] border border-[#FFFFFF4D] rounded-[55px] flex justify-start pl-[20px] items-center mt-[15px]">
              <div>
                <p className="text-[#dddddd] text-[15px]">{t('yourIncome')}</p>
                <p className="text-[25px] text-[#26A17B] ">999,999,999.00</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
