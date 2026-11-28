'use client';

import { useState } from 'react';
import type { AuthLanguage } from './authTranslations';
import { authTranslations } from './authTranslations';

export function PasswordField({
  placeholder,
  required = false,
  autoComplete = 'current-password',
  language,
  name,
  value,
  onChange,
}: {
  placeholder: string;
  required?: boolean;
  autoComplete?: string;
  language: AuthLanguage;
  name?: string;
  value?: string;
  onChange?: (value: string) => void;
}) {
  const [isVisible, setIsVisible] = useState(false);
  const copy = authTranslations[language];

  return (
    <div className="relative max-w-[580px] w-full">
      <img
        src="/icon/lock-icon.svg"
        alt="lock"
        className="absolute left-6 top-1/2 transform -translate-y-1/2 w-[15px] h-[15px]"
      />
      <input
        type={isVisible ? 'text' : 'password'}
        name={name}
        value={value}
        onChange={event => onChange?.(event.target.value)}
        className="bg-[#373737] w-full h-[52px] sm:h-[70px] pl-12 sm:pl-14 pr-12 sm:pr-14 rounded-[55px] border border-[#555555] text-sm sm:text-base text-white placeholder:text-[#858585] focus:outline-none focus:border-[#0af] transition-all duration-200"
        placeholder={placeholder}
        autoComplete={autoComplete}
        required={required}
      />
      <button
        type="button"
        className="absolute right-4 sm:right-6 top-1/2 transform -translate-y-1/2"
        onClick={() => setIsVisible(visible => !visible)}
        aria-label={isVisible ? copy.hidePassword : copy.showPassword}
      >
        <img src="/icon/see-Icon.svg" alt="" className="w-[18px] h-[18px]" />
      </button>
    </div>
  );
}
