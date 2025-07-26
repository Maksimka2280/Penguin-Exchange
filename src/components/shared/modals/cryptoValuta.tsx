'use client';

import { useState } from 'react';
import { IoChevronDown, IoChevronUp } from 'react-icons/io5';

const currencyData = [
  { code: 'USDT', icon: '/icon/icons8-tether-48.png' },
  { code: 'CHF', icon: '/icon/franc.png' },
  { code: 'USD', icon: '/icon/coin.png' },
  { code: 'EUR', icon: '/icon/icons8-euro-64.png' },
  { code: 'UAH', icon: '/icon/hryvnia.png' },
];

type CryptoValProps = {
  chevronColor?: string;
  selected: string;
  onChange: (code: string) => void;
};

export const CryptoVal = ({ chevronColor = 'white', selected, onChange }: CryptoValProps) => {
  const [open, setOpen] = useState(false);

  const selectedCurrency = currencyData.find(c => c.code === selected);

  return (
    <div className="relative inline-block text-left">
      <button
        onClick={() => setOpen(!open)}
        className="relative w-[35px] h-[70px] sm:w-[130px] sm:h-[57px] bg-[#222222] rounded-[48px] text-[10px] sm:text-[18px] text-[#a0a0a0] flex flex-col sm:flex-row items-center justify-start pt-[5px] sm:pt-0 sm:justify-center sm:gap-[6px] sm:pr-[15px]"
      >
        {selectedCurrency && (
          <img
            src={selectedCurrency.icon}
            alt={selectedCurrency.code}
            className="sm:w-10 sm:h-10 w-7 h-7 object-contain"
          />
        )}
        <span className="truncate">{selected}</span>

        <span
          className="sm:absolute sm:top-1/2 sm:-right-7 sm:-translate-y-1/2"
          style={{ color: chevronColor }}
        >
          {open ? <IoChevronUp size={16} /> : <IoChevronDown size={16} />}
        </span>
      </button>

      <div
        className={`absolute mt-2 right-0 w-[110px] bg-[#222222] rounded-[20px] shadow-lg z-10 pl-[10px] py-2
          transition-all duration-300 ease-in-out
          ${open ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}
        `}
        style={{ pointerEvents: open ? 'auto' : 'none' }}
      >
        {currencyData.map(({ code, icon }) => (
          <div
            key={code}
            onClick={() => {
              onChange(code);
              setOpen(false);
            }}
            className="flex items-center justify-between py-1 rounded-md cursor-pointer"
          >
            <span className="flex items-center gap-2 text-[#a0a0a0] text-[16px]">
              <img src={icon} alt={code} className="w-9 h-9 object-contain" />
              <span>{code}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
