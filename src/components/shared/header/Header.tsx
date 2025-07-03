import { Language } from '../modals/Language';
import { Login } from '../modals/User/Login';

export const Header = () => {
  return (
    <header
      className="w-full py-4 text-white border rounded-[55px]  backdrop-blur-[112.2px] "
      style={{ borderColor: '#383838', backgroundColor: 'rgba(255,255,255,0.05)' }}
    >
      <div className="  w-full mx-auto px-[15px] flex items-center justify-between">
        {/* Логотип и текст */}
        <div className="flex items-center gap-[20px]">
          <div className="w-[47px] h-[47px] rounded-[55px] border border-[#383838] !bg-white bg-opacity-0 backdrop-blur-[112.2px] flex items-center justify-center">
            <img src="/img/Vector-Photoroom1.svg" alt="Logo" />
          </div>
          <div className="leading-none">
            <p className="text-[20px] font-bold m-0 p-0">PENGUIN</p>
            <p className="text-[13px] font-[300] m-0 p-0">Exchange</p>
          </div>
        </div>

        {/* Навигация по центру */}
        <nav>
          <ul className="flex gap-[53px] text-[15px] font-[300]">
            <li className="cursor-pointer">О нас</li>
            <li className="cursor-pointer">Калькулятор</li>
            <li className="cursor-pointer">Отзывы</li>
            <li className="cursor-pointer">Панель управления</li>
          </ul>
        </nav>

        {/* Язык или что-то ещё справа */}
        <div className="flex gap-[10px]">
          <Language />
          <Login />
        </div>
      </div>
    </header>
  );
};
