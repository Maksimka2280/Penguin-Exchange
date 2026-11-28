'use client';

import { useLanguage } from '@/shared/i18n/LanguageProvider';

function BrandMark() {
  return (
    <div className="flex items-center gap-[20px]">
      <div className="w-[47px] h-[47px] rounded-[55px] border border-[#383838] !bg-white bg-opacity-0 backdrop-blur-[112.2px] flex items-center justify-center">
        <img src="/img/Vector-Photoroom1.svg" alt="Logo" />
      </div>
      <div className="leading-none text-white">
        <p className="text-[20px] font-bold m-0 p-0">PENGUIN</p>
        <p className="text-[13px] font-[300] m-0 p-0">Exchange</p>
      </div>
    </div>
  );
}

function CoverageCard() {
  const { t } = useLanguage();
  return (
    <div
      className="w-full lg:flex-[0_0_65%] h-[350px] lg:rounded-[55px] rounded-[35px] bg-[#0f0f0f] backdrop-blur-md bg-no-repeat bg-center bg-cover lg:pt-[30px] pt-[20px] lg:pl-[30px] pl-[20px]"
      style={{ backgroundImage: 'url(/img/bg-block.svg)' }}
    >
      <BrandMark />
      <p className="text-white text-[20px] lg:text-[34px] leading-[1] lg:mt-[45px] mt-[20px]">
        {t('coverageTitle')}
        <br />
        {t('switzerland')}
      </p>
      <p className="text-[#FFFFFFB2] font-light lg:text-[20px] text-[11px] lg:mt-[30px] mt-[15px]">
        {t('coverageDescription')}
      </p>
    </div>
  );
}

function SafetyCard() {
  const { t } = useLanguage();
  return (
    <div className="w-full lg:flex-[0_0_30%] lg:h-[350px] h-[195px] rounded-[35px] lg:rounded-[55px] bg-[#26A17B] lg:pt-[30px] pt-[20px] lg:pl-[30px] pl-[20px] flex flex-col items-start">
      <img src="/icon/ico-verif.png" alt="Logo" />
      <p className="text-white lg:text-[34px] text-[20px] leading-[1] lg:mt-[45px] mt-[15px]">
        {t('safetyTitle')}
      </p>
      <p className="text-[#FFFFFFB2] font-light lg:text-[20px] text-[12px] lg:mt-[30px] mt-[10px]">
        {t('safetyDescription')}
      </p>
    </div>
  );
}

function TradeStepsCard() {
  const { t } = useLanguage();
  return (
    <div className="w-full lg:flex-[0_0_30%] lg:h-[350px] h-[195px] lg:rounded-[55px] rounded-[35px] bg-[#D02001] lg:pt-[30px] pt-[20px] lg:pl-[30px] pl-[20px] flex flex-col items-start">
      <img src="/icon/clock-icon.png" alt="Logo" />
      <p className="text-white lg:text-[34px] text-[20px] leading-[1] lg:mt-[45px] mt-[15px]">
        {t('tradeSteps')}
      </p>
      <p className="text-[#FFFFFFB2] font-light lg:text-[20px] text-[12px] lg:mt-[30px] mt-[10px]">
        {t('tradeStepsDescription')}
      </p>
    </div>
  );
}

function TeamCard() {
  const { t } = useLanguage();
  return (
    <div className="w-full lg:flex-[0_0_65%] h-[350px] lg:rounded-[55px] bg-responsive rounded-[35px] bg-[#0f0f0f] backdrop-blur-md bg-no-repeat bg-center bg-cover lg:pt-[30px] pt-[20px] lg:pl-[30px] pl-[20px]">
      <BrandMark />
      <p className="text-white text-[20px] lg:text-[34px] leading-[1] lg:mt-[45px] mt-[20px]">
        {t('teamTitle')}
      </p>
      <p className="text-[#FFFFFFB2] font-light lg:text-[20px] text-[11px] lg:mt-[30px] mt-[15px] leading-[1.4]">
        {t('teamDescription')}
      </p>
    </div>
  );
}

export function CompanyCards() {
  return (
    <>
      <div className="flex gap-[30px] items-center justify-center flex-wrap mt-[40px] w-full">
        <CoverageCard />
        <SafetyCard />
      </div>
      <div className="flex gap-[30px] items-center justify-center flex-wrap mt-[30px] w-full">
        <TradeStepsCard />
        <TeamCard />
      </div>
    </>
  );
}
