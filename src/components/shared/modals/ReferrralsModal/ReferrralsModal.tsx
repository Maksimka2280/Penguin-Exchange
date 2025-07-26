// Trade_modal.tsx
'use client';
import { X } from 'lucide-react';
import { useEffect } from 'react';
import { Language } from '../Language';
import { ReferalsModal } from '../../referals/referalsModal';

export const ReferalsMModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-[70] flex items-start pt-[30px] justify-center">
      <div className="bg-[#1a1a1a] rounded-[30px] z-50 pt-[40px] px-8 max-w-[1380px] w-full h-[650px] lg:h-[800px] overflow-y-auto">
        <div className="flex justify-between items-center w-full sticky top-0 z-50 ">
          <div className="w-[585px] h-[66px] rounded-[55px] bg-white/10 text-white backdrop-blur-3xl flex justify-between items-center font-light text-[15px] px-8 hidden lg:flex">
            <a
              href="#our-team"
              onClick={e => {
                e.preventDefault();
                onClose();
                document.querySelector('#our-team')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:underline transition-all"
            >
              О нас
            </a>
            <a
              href="#calc"
              onClick={e => {
                e.preventDefault();
                onClose();
                document.querySelector('#calc')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:underline transition-all"
            >
              Калькулятор
            </a>
            <a
              href="#feedback"
              onClick={e => {
                e.preventDefault();
                onClose();
                document.querySelector('#feedback')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:underline transition-all"
            >
              Отзывы
            </a>
            <a
              href="#dashboard"
              onClick={e => {
                e.preventDefault();
                onClose();
                document.querySelector('#dashboard')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:underline transition-all"
            >
              Панель управления
            </a>
          </div>

          <div className="flex items-center justify-between w-full lg:w-[160px] lg:justify-end gap-[10px] pb-[20px]">
            <div className="w-[47px] h-[47px] rounded-[55px] lg:hidden border border-[#383838] !bg-white bg-opacity-0 backdrop-blur-[112.2px] flex items-center justify-center">
              <button>
                <img src="/img/Vector-Photoroom1.svg" alt="Logo" />
              </button>
            </div>
            <div className="flex items-center gap-[10px]">
              <Language />
            </div>
            <button
              onClick={onClose}
              className="ml-auto w-[50px] h-[50px] bg-[#333333] rounded-[55px] flex items-center justify-center text-white"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        <h1 className="lg:text-[52px] text-[25px] text-left  lg:mt-[30px] mb-[20px] text-white">
          Твои рефералы
        </h1>
        <p className="text-[11px] sm:text-[20px] text-[#FFFFFFB2] lg:mb-[50px] mb-[20px] font-light w-full max-w-[900px]">
          Приглашай своих друзей и знакомых и зарабатывай на их обмене. Размер вознаграждения
          зависит от твоего статуса, подробнее про статусы можно почитать по ссылке.
        </p>
        <div className="w-full flex flex-wrap gap-6">
          <ReferalsModal />
          <ReferalsModal />
          <ReferalsModal />
          <ReferalsModal />
          <ReferalsModal />
        </div>
        <div className="sticky bottom-6 lg:flex hidden items-center gap-[20px] mt-[220px] text-white">
          <div className="w-[47px] h-[47px] rounded-[55px] border border-[#383838] !bg-white bg-opacity-0 backdrop-blur-[112.2px] flex items-center justify-center">
            <button>
              <img src="/img/Vector-Photoroom1.svg" alt="Logo" />
            </button>
          </div>
          <div className="leading-none">
            <p className="text-[20px] font-bold m-0 p-0">PENGUIN</p>
            <p className="text-[13px] font-[300] m-0 p-0">Exchange</p>
          </div>
        </div>
      </div>
    </div>
  );
};
