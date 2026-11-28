'use client';

import { AiOutlineArrowRight } from 'react-icons/ai';
import LineMove from '@/components/ui/line-move/line-move';

export function SectionNavigation({ className = '' }: { className?: string }) {
  const scrollPage = (direction: 'up' | 'down') => {
    window.scrollBy({
      top: direction === 'up' ? -window.innerHeight : window.innerHeight,
      behavior: 'smooth',
    });
  };

  return (
    <div
      className={`w-full flex flex-col sm:flex-row gap-[40px] mt-[40px] z-50 justify-between items-center px-4 ${className}`}
    >
      <div className="flex gap-[10px] sm:pl-[30px] z-50">
        <button
          onClick={() => scrollPage('up')}
          className="group flex justify-center items-center w-[38px] h-[38px] rounded-[32.66px] border border-[#383838] bg-white/10 backdrop-blur-[66.62px]"
          style={{ transform: 'rotate(-90deg)' }}
        >
          <AiOutlineArrowRight
            className="text-[#383838] transition duration-300 group-hover:text-white"
            size={17}
          />
        </button>
        <button
          onClick={() => scrollPage('down')}
          className="group flex justify-center items-center w-[38px] h-[38px] rotate-90 rounded-[32.66px] border border-[#383838] bg-white/10 backdrop-blur-[66.62px]"
        >
          <AiOutlineArrowRight
            className="text-[#383838] transition duration-300 group-hover:text-white"
            size={17}
          />
        </button>
      </div>
      <LineMove percent={10} />
      <p className="text-[#4d4d4d] z-50 text-[15px] !font-light hidden sm:block">2025-2026</p>
    </div>
  );
}
