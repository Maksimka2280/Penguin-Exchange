'use client';
import { ArrowRight, X } from 'lucide-react';
import { Language } from '../Language';

type Props = {
  onClose: () => void;
  onOpenRegister: () => void;
};

const ModalMenu = ({ onClose, onOpenRegister }: Props) => {
  const handleNavClick = () => {
    onClose();
  };
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-start pt-[40px] justify-center px-4">
      <div className="bg-[#1A1A1A] rounded-[30px] w-full  px-4 sm:px-6 py-6 relative text-white">
        {/* Шапка */}
        <div className="flex items-center gap-[10px] pb-[20px]">
          <div className="flex items-center gap-[10px]">
            <button className="w-[47px] h-[47px] rounded-[55px] border border-[#383838] !bg-white flex justify-center items-center">
              <img src="/img/Vector-Photoroom1.svg" alt="Logo" />
            </button>
            <Language />
          </div>
          <button
            onClick={onClose}
            className="ml-auto w-[50px] h-[50px] bg-[#333333] rounded-[55px] flex items-center justify-center"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="flex flex-col gap-3 text-[12px]">
          {['О нас', 'Панель управления', 'Калькулятор', 'Отзывы'].map(item => (
            <a
              key={item}
              href={
                item === 'Калькулятор'
                  ? '/#calc'
                  : item === 'Отзывы'
                    ? '/#feedback'
                    : item === 'О нас'
                      ? '/#our-team'
                      : '#'
              }
              className="w-full h-[35px] flex items-center justify-between rounded-[35px] border border-[#383838] backdrop-blur-[121px] bg-white/10 px-4 py-3"
              onClick={handleNavClick} 
            >
              <span>{item}</span>
              <ArrowRight size={15} />
            </a>
          ))}
        </nav>



        <div className="flex justify-start gap-4 mt-6">
          <div className="flex gap-[10px] h-[43px]">
            <img src="/icon/vk.svg" alt="VK" />
            <img src="/icon/telegram.svg" alt="Telegram" />
            <img src="/icon/whatsup.svg" alt="WhatsApp" />
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 text-[12px]">
          <button className="bg-white w-full h-[57px] text-black rounded-[55px]">
            Войти в систему
          </button>
          <button
            className="bg-[#0164EB] w-full h-[57px] rounded-[55px] font-light"
            onClick={() => {
              onClose();
              onOpenRegister();
            }}
          >
            Зарегистрироваться
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalMenu;
