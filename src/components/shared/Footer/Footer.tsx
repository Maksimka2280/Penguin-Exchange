'use client';

import { Login } from '../modals/User/Login';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/shared/i18n/LanguageProvider';

export const Footer = () => {
  const { t } = useLanguage();
  return (
    <footer
      className="lg:px-[50px] px-[10px]"
      style={{
        backgroundImage: 'url(\'/img/bg-blur.png\')',
      }}
    >
      <div className=" w-full mx-auto flex flex-wrap md:flex-nowrap justify-center lg:justify-between items-center gap-y-8 gap-x-8 mt-[60px] md:mt-[130px] mb-[30px] pt-[32px] ">
        <div className="flex items-center gap-[50px] lg:gap-[20] text-white justify-center ">
          <div className="flex items-center gap-[10px] lg:gap-[20] text-white ">
            <div className="lg:w-[50px] lg:h-[50px] w-[40px] h-[40px] rounded-[55px] border border-[#383838] !bg-white bg-opacity-0 backdrop-blur-[112.2px] flex items-center justify-center">
              <img src="/img/Vector-Photoroom1.svg" alt="Logo" className="h-7 lg:h-9" />
            </div>
            <div className="leading-none">
              <p className="lg:text-[20px] text-[16px] font-bold m-0 p-0">PENGUIN</p>
              <p className="lg:text-[13px] text-[11px] font-[300] m-0 p-0">Exchange</p>
            </div>
          </div>

          <div className="flex gap-[10px] xl:hidden">
            <Login />
          </div>
        </div>
        <div className=" flex flex-col lg:flex-row text-white text-[11px] lg:text-[15px] lg:gap-[70px] gap-[20px]">
          <div className="flex flex-col gap-[20px] ">
            <a
              href="#our-team"
              className="w-[300px] hover:underline lg:w-full lg:h-full h-[35px] flex items-center  justify-between rounded-[35px] lg:rounded-0 border border-[#383838] lg:border-0 backdrop-blur-[121px] bg-white/10 md:backdrop-blur-0 md:bg-transparent  px-4 lg:px-0"
            >
              <span>{t('navAbout')}</span>
              <span className="block lg:hidden">
                <ArrowRight size={15} />
              </span>
            </a>
            <a
              href="#calc"
              className="w-[300px] hover:underline lg:w-full lg:h-full h-[35px] flex items-center  justify-between rounded-[35px] lg:rounded-0 border border-[#383838] lg:border-0 backdrop-blur-[121px] bg-white/10 md:backdrop-blur-0 md:bg-transparent  px-4 lg:px-0"
            >
              {t('navCalculator')}
              <span className="block lg:hidden">
                <ArrowRight size={15} />
              </span>
            </a>
          </div>
          <div className="flex flex-col gap-[20px]">
            <a
              href="#calc"
              className="w-[300px] hover:underline lg:w-full lg:h-full h-[35px] flex items-center  justify-between rounded-[35px] lg:rounded-0 border border-[#383838] lg:border-0 backdrop-blur-[121px] bg-white/10 md:backdrop-blur-0 md:bg-transparent  px-4 lg:px-0"
            >
              <span>{t('navDashboard')}</span>
              <span className="block lg:hidden">
                <ArrowRight size={15} />
              </span>
            </a>
            <a
              href="#calc"
              className="w-[300px] hover:underline lg:w-full lg:h-full h-[35px] flex items-center  justify-between rounded-[35px] lg:rounded-0 border border-[#383838] lg:border-0 backdrop-blur-[121px] bg-white/10 md:backdrop-blur-0 md:bg-transparent  px-4 lg:px-0"
            >
              <span>{t('navReviews')}</span>
              <span className="block lg:hidden">
                <ArrowRight size={15} />
              </span>
            </a>
          </div>
        </div>
        <div className="flex gap-[10px] h-[38px] lg:h-[50px] hidden xl:flex">
          <img src="/icon/vk.svg" alt="" />
          <img src="/icon/telegram.svg" alt="" />
          <img src="/icon/whatsup.svg" alt="" />
        </div>
        <div className="flex items-center !justify-center  gap-[50px] lg:gap-[20]">
          <div className="flex gap-[10px] h-[38px] xl:h-[50px] xl:hidden">
            <img src="/icon/vk.svg" alt="" />
            <img src="/icon/telegram.svg" alt="" />
            <img src="/icon/whatsup.svg" alt="" />
          </div>
          <div className="flex items-center gap-0 lg:gap-[10px]">
            <a href="#main" className="text-[#4d4d4d] text-[15px] flex items-center gap-[15px]">
              <span className="hidden xl:block">{t('goHome')}</span>{' '}
              <img src="/img/arrow-globall.svg" alt="" className="sm:h-[50px] h-[38px]" />
            </a>
            <div className="flex gap-[10px] ">
              <div className="hidden xl:block">
                <Login />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="h-[1px] w-full  bg-[#303030]"></div>

      <div className="text-[#4d4d4d]  w-full px-4 mx-auto flex flex-col sm:flex-row gap-[25px] sm:gap-0 items-center justify-between sm:items-center flex-wrap py-[40px]">
        <p>{t('privacyPolicy')}</p>
        <p>{t('soleProprietor')}</p>
        <p>{t('taxId')}: 744714086260</p>
        <p>{t('websiteDevelopment')}</p>
      </div>
    </footer>
  );
};
