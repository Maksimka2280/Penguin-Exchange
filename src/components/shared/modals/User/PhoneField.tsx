import type { AuthLanguage } from './authTranslations';
import { authTranslations } from './authTranslations';

export function PhoneField({
  required = false,
  language,
  name,
  value,
  onChange,
}: {
  required?: boolean;
  language: AuthLanguage;
  name?: string;
  value?: string;
  onChange?: (value: string) => void;
}) {
  return (
    <div className="relative max-w-[580px] w-full">
      <img
        src="/icon/phone-icon.svg"
        alt="icon"
        className="absolute left-6 top-1/2 transform -translate-y-1/2 w-[15px] h-[15px]"
      />
      <input
        type="tel"
        name={name}
        value={value}
        onChange={event => onChange?.(event.target.value)}
        className="bg-[#373737] w-full h-[52px] sm:h-[70px] pl-12 sm:pl-14 pr-5 sm:pr-6 rounded-[55px] border border-[#555555] text-sm sm:text-base text-[#858585] placeholder:text-[#858585] focus:outline-none focus:border-[#0af] transition-colors duration-200"
        placeholder={authTranslations[language].phonePlaceholder}
        autoComplete="tel"
        required={required}
      />
    </div>
  );
}
