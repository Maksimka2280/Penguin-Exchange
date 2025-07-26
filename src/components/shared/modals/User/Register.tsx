'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import { Language } from '../Language';

type Props = {
  onClose: () => void;
};

export const RegisterModal = ({ onClose }: Props) => {
  const [showPassword, setShowPassword] = useState(false);
  const togglePassword = () => setShowPassword(prev => !prev);

  return (
    <div className="fixed inset-0  bg-opacity-60 z-50 flex items-start pt-[30px] justify-center ">
      <div className="bg-[#1a1a1a] rounded-[30px] z-50 pt-[40px] px-8 max-w-[1380px] w-full h-[650px] lg:h-[800px]">
        <div className="flex justify-between items-center w-full">
          <div className="w-[585px] h-[66px] rounded-[55px] bg-white/10 backdrop-blur-3xl flex justify-between items-center font-light text-[15px] px-8 hidden lg:flex">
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
              className="ml-auto w-[50px] h-[50px] bg-[#333333] rounded-[55px] flex items-center justify-center"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        <h1 className="lg:text-[52px] text-[25px] text-center lg:text-left lg:mb-[50px] lg:mt-[30px] mb-[20px] ">
          Регистрация
        </h1>

        <div className="max-w-[585px] w-full">
          <form action="">
            <div className="flex flex-col gap-[15px]">
              <div className="relative max-w-[580px] w-full">
                <img
                  src="/icon/phone-icon.svg"
                  alt="icon"
                  className="absolute left-6 top-1/2 transform -translate-y-1/2 w-[15px] h-[15px]"
                />
                <input
                  type="number"
                  className="bg-[#373737] w-full h-[70px] pl-14 pr-6 rounded-[55px] border border-[#555555] text-[#858585] placeholder:text-[#858585] focus:outline-none focus:border-transparent"
                  placeholder="+ 7 (999) 999-99-99"
                />
              </div>

              <div className="relative max-w-[580px] w-full">
                <img
                  src="/icon/sms.svg"
                  alt="lock"
                  className="absolute left-6 top-1/2 transform -translate-y-1/2 w-[15px] h-[15px]"
                />
                <input
                  type="email"
                  className="bg-[#373737] w-full h-[70px] pl-14 pr-14 rounded-[55px] border border-[#555555] text-white placeholder:text-[#858585] focus:outline-none focus:border-[#0af] transition-all duration-200"
                  placeholder="Введите свою почту"
                />
              </div>
              <div className="relative max-w-[580px] w-full">
                <img
                  src="/icon/lock-icon.svg"
                  alt="lock"
                  className="absolute left-6 top-1/2 transform -translate-y-1/2 w-[15px] h-[15px]"
                />
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="bg-[#373737] w-full h-[70px] pl-14 pr-14 rounded-[55px] border border-[#555555] text-white placeholder:text-[#858585] focus:outline-none focus:border-[#0af] transition-all duration-200"
                  placeholder="Введите пароль"
                />
                <img
                  src="/icon/see-Icon.svg"
                  alt="toggle visibility"
                  className="absolute right-6 top-1/2 transform -translate-y-1/2 w-[18px] h-[18px] cursor-pointer"
                  onClick={togglePassword}
                />
              </div>
              <div className="relative max-w-[580px] w-full">
                <img
                  src="/icon/lock-icon.svg"
                  alt="lock"
                  className="absolute left-6 top-1/2 transform -translate-y-1/2 w-[15px] h-[15px]"
                />
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="bg-[#373737] w-full h-[70px] pl-14 pr-14 rounded-[55px] border border-[#555555] text-white placeholder:text-[#858585] focus:outline-none focus:border-[#0af] transition-all duration-200"
                  placeholder="Повторите пароль"
                />
                <img
                  src="/icon/see-Icon.svg"
                  alt="toggle visibility"
                  className="absolute right-6 top-1/2 transform -translate-y-1/2 w-[18px] h-[18px] cursor-pointer"
                  onClick={togglePassword}
                />
              </div>
            </div>
          </form>

          <div className="mt-6 flex flex-col gap-3 text-[12px]">
            <button className="bg-[#0164EB] w-full h-[57px] rounded-[55px] font-light">
              Зарегистрироваться
            </button>
          </div>
        </div>
        <div className="flex items-center gap-[20px] mt-[50px] hidden lg:flex">
          <div className="w-[47px] h-[47px] rounded-[55px] border border-[#383838] !bg-white bg-opacity-0 backdrop-blur-[112.2px] flex items-center justify-center">
            <button>
              <img src="/img/Vector-Photoroom1.svg" alt="Logo" />
            </button>
          </div>
          <div className="leading-none  ">
            <p className="text-[20px] font-bold m-0 p-0">PENGUIN</p>
            <p className="text-[13px] font-[300] m-0 p-0">Exchange</p>
          </div>
        </div>
      </div>
    </div>
  );
};
