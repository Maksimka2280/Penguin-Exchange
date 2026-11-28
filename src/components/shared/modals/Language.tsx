'use client';

import { useState } from 'react';
import { IoChevronDown, IoChevronUp } from 'react-icons/io5';
import { useLanguage } from '@/shared/i18n/LanguageProvider';

export const Language = () => {
  const [open, setOpen] = useState(false);
  const { language, setLanguage } = useLanguage();
  const selected = language === 'ru' ? 'Рус' : 'En';
  const languages = [
    { code: 'ru' as const, label: 'Рус' },
    { code: 'en' as const, label: 'En' },
  ];
  return (
    <div className="relative inline-block text-left">
      <button
        type="button"
        aria-label={language === 'ru' ? 'Выбрать язык' : 'Select language'}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="w-[93px] h-[47px] px-4 rounded-[48px] text-white flex items-center justify-center gap-[15px] 
          border-[1px] border-transparent lg:border-[#6d6a69]"
      >
        <span>{selected}</span>
        {open ? <IoChevronUp /> : <IoChevronDown />}
      </button>

      {open && (
        <div className="absolute mt-2 right-0 w-[93px] bg-white rounded-[20px] shadow-lg z-10 p-2">
          {languages.map(item => (
            <button
              type="button"
              key={item.code}
              onClick={() => {
                setLanguage(item.code);
                setOpen(false);
              }}
              className="flex w-full items-center justify-between px-2 py-1 hover:bg-gray-100 rounded-md cursor-pointer"
            >
              <span className="text-black text-[16px]">{item.label}</span>
              <span
                className="w-2 h-2 rounded-full bg-black opacity-100"
                style={{ visibility: language === item.code ? 'visible' : 'hidden' }}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
