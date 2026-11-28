'use client';

import { useState } from 'react';
import { useLanguage } from '@/shared/i18n/LanguageProvider';

export function ProfileUserCard() {
  const [showPassword, setShowPassword] = useState(false);
  const { t } = useLanguage();

  return (
    <div
      className="h-full min-h-[350px] border rounded-[28px] sm:rounded-[40px] lg:rounded-[55px] backdrop-blur-[112.2px] px-4 sm:px-[20px] py-4 sm:py-[20px]"
      style={{ borderColor: '#383838', backgroundColor: 'rgba(255,255,255,0.05)' }}
    >
      <div className="flex gap-3 sm:gap-[20px] items-center">
        <img src="/img/image.png" alt="" className="h-12 sm:h-16 rounded-full" />
        <div>
          <p className="text-white text-[20px] sm:text-[25px]">{t('profileName')}</p>
          <p className="text-[#FFFFFFB2] font-light text-[11px] sm:text-[15px]">{t('profileCity')}</p>
        </div>
        <img src="/icon/edit.svg" alt="" className="ml-auto" />
      </div>
      <form action="" className="flex flex-col gap-2 sm:gap-[10px] mt-4 sm:mt-[20px]">
        <label className="relative max-w-[580px] w-full">
          <img
            src="/icon/phone-icon.svg"
            alt=""
            className="absolute left-6 top-1/2 -translate-y-1/2 w-[15px] h-[15px]"
          />
          <input
            type="tel"
            name="phone"
            required
            className="bg-[#373737] w-full h-12 sm:h-[70px] pl-12 sm:pl-14 pr-4 sm:pr-6 rounded-[55px] border border-[#555555] text-sm sm:text-base text-[#858585] placeholder:text-[#858585] focus:outline-none focus:border-transparent transition-colors duration-200 focus:border-white/50"
            placeholder={t('phoneNumber')}
          />
        </label>
        <label className="relative max-w-[580px] w-full">
          <img
            src="/icon/sms.svg"
            alt=""
            className="absolute left-6 top-1/2 -translate-y-1/2 w-[15px] h-[15px]"
          />
          <input
            type="email"
            name="email"
            required
            className="bg-[#373737] w-full h-12 sm:h-[70px] pl-12 sm:pl-14 pr-14 rounded-[55px] border border-[#555555] text-sm sm:text-base text-white placeholder:text-[#858585] focus:outline-none focus:border-[#0af] transition-all duration-200"
            placeholder={t('enterEmail')}
          />
        </label>
        <label className="relative max-w-[580px] w-full">
          <img
            src="/icon/lock-icon.svg"
            alt=""
            className="absolute left-6 top-1/2 -translate-y-1/2 w-[15px] h-[15px]"
          />
          <input
            type={showPassword ? 'text' : 'password'}
            name="password"
            required
            className="bg-[#373737] w-full h-12 sm:h-[70px] pl-12 sm:pl-14 pr-14 rounded-[55px] border border-[#555555] text-sm sm:text-base text-white placeholder:text-[#858585] focus:outline-none focus:border-[#0af] transition-all duration-200"
            placeholder={t('enterPassword')}
          />
          <button
            type="button"
            className="absolute right-6 top-1/2 -translate-y-1/2"
            onClick={() => setShowPassword(isVisible => !isVisible)}
            aria-label={showPassword ? t('hidePassword') : t('showPassword')}
          >
            <img src="/icon/see-Icon.svg" alt="" className="w-[18px] h-[18px]" />
          </button>
        </label>
      </form>
    </div>
  );
}
