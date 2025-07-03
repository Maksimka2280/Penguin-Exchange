'use client';

import { useState } from 'react';
import { IoChevronDown, IoChevronUp } from 'react-icons/io5';

export const Language = () => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState('Рус');

  const languages = ['Рус', 'En'];
  return (
    <>
      <div className="relative inline-block text-left">
        <button
          onClick={() => setOpen(!open)}
          className="w-[93px] h-[47px] px-4 border-[#6d6a69] rounded-[48px] border-1 text-white flex items-center justify-center gap-[15px]"
        >
          <span>{selected}</span>
          {open ? <IoChevronUp /> : <IoChevronDown />}
        </button>

        {open && (
          <div className="absolute mt-2 right-0 w-[93px] bg-white rounded-[20px] shadow-lg z-10 p-2">
            {languages.map(lang => (
              <div
                key={lang}
                onClick={() => {
                  setSelected(lang);
                  setOpen(false);
                }}
                className="flex items-center justify-between px-2 py-1 hover:bg-gray-100 rounded-md cursor-pointer"
              >
                <span className="text-black text-[16px]">{lang}</span>
                <span
                  className="w-2 h-2 rounded-full bg-black opacity-100"
                  style={{ visibility: selected === lang ? 'visible' : 'hidden' }}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};
