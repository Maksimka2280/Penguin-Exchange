'use client';

import { useActiveCurrency } from '@/hooks/home/useActiveCurrency';
import { SectionNavigation } from './SectionNavigation';
import { useLanguage } from '@/shared/i18n/LanguageProvider';

export function HeroSection() {
  const { currencies, activeIndex } = useActiveCurrency();
  const { language, t } = useLanguage();

  const currencyTicker = (spacing: string) => (
    <ul className="flex items-center text-[15px] font-light">
      {currencies.map((currency, index) => (
        <li
          key={currency}
          className={`flex items-center transition-colors duration-500 ease-in-out cursor-pointer
            ${index === activeIndex ? 'text-white animate-pulse' : 'text-[#7e7e7e]'}
            hover:text-white hover:scale-105`}
        >
          <span>{currency}</span>
          {index < currencies.length - 1 && (
            <span className={`${spacing} text-[#7e7e7e] text-[20px] animate-fadeInDot`}>·</span>
          )}
        </li>
      ))}
    </ul>
  );

  return (
    <div className="relative min-h-screen">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(/img/backroundImg.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />
      <main className="main-content relative z-10 flex flex-col items-center justify-center min-h-screen animate-fadeInUp">
        <div className="flex flex-col sm:flex-row items-center sm:items-end" id="main">
          <h1
            className={`text-white leading-none ${
              language === 'en'
                ? 'text-[56px] sm:text-[64px] xl:text-[130px] 2xl:text-[180px]'
                : 'text-[76px] sm:text-[100px] xl:text-[200px] 2xl:text-[270px]'
            }`}
          >
            {t('heroTitle')}
          </h1>
          <div className="flex flex-col pb-[17px]">
            <div
              className="max-w-[500px] w-full h-[57px] hidden xl:flex bg-white/10 backdrop-blur-[121px] border border-[#383838] rounded-[48px] ml-[30px] items-center justify-center px-6"
              style={{ borderWidth: '1.08px' }}
            >
              {currencyTicker('mx-5')}
            </div>
            <h2
              className={`2xl:text-center text-[#505050] leading-none mt-0 ml-[15px] ${
                language === 'en'
                  ? 'text-[52px] sm:text-[45px] xl:text-[75px] 2xl:text-[110px]'
                  : 'text-[76px] sm:text-[60px] xl:text-[100px] 2xl:text-[150px]'
              }`}
            >
              {t('heroSubtitle')}
            </h2>
          </div>
        </div>
        <p className="text-[#FFFFFFB2] sm:text-[15px] xl:text-[18px] sm:w-[700px] text-[12px] !font-[300] sm:mt-[30px] mt-[15px] text-center px-4">
          {t('heroDescription')}
        </p>
        <div className="flex gap-[10px] sm:mt-[45px] mt-[25px]">
          <a
            href=""
            className="sm:w-[260px] sm:h-[70px] w-[45px] h-[45px] text-[15px] text-white rounded-[55px] flex items-center justify-center font-light transition-transform duration-300 hover:scale-105 hover:bg-white/20"
            style={{
              backdropFilter: 'blur(23.2px)',
              WebkitBackdropFilter: 'blur(23.2px)',
              backgroundColor: 'rgba(255,255,255,0.08)',
            }}
          >
            <span className="hidden sm:block">{t('support')}</span>
            <span>
              <img src="/icon/device-message.svg" alt="" className="block sm:hidden h-[15px]" />
            </span>
          </a>
          <a
            href="#calc"
            className="sm:w-[260px] w-[190px] sm:h-[70px] h-[45px] sm:text-[15px] text-[12px] bg-white rounded-[55px] flex gap-[18px] items-center justify-center !font-light transition-transform duration-300 hover:scale-105 hover:brightness-90"
          >
            {t('orderExchange')} <img src="/icon/arrow-Icon.svg" alt="" />
          </a>
        </div>
        <div className="mt-[50px] block xl:hidden animate-fadeInUp animation-delay-[600ms]">
          {currencyTicker('mx-3')}
        </div>
      </main>
      <SectionNavigation className="!mt-[-200px] sm:!mt-0" />
    </div>
  );
}
