'use client';
import LineMove from '@/components/ui/line-move/line-move';
import { useEffect, useState } from 'react';
import { AiOutlineArrowRight } from 'react-icons/ai';

export default function Home() {
  const currencies = ['USDT', 'BTC', 'ETH', 'CHF', 'USD', 'EUR'];
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex(prevIndex => (prevIndex + 1) % currencies.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div className="relative min-h-screen">
        {/* Фон вынесен наружу */}
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: "url('/img/backroundImg.png')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        />

        <main className="main-content relative z-10 flex flex-col items-center justify-center min-h-screen">
          <div className="flex items-end">
            <h1 className="text-white text-[270px] leading-none">ОБМЕН</h1>
            <div className="flex flex-col pb-[17px]">
              <div
                className="max-w-[500px] w-full h-[57px] bg-white/10 backdrop-blur-[121px] border border-[#383838] rounded-[48px] ml-[30px] flex items-center justify-center px-6"
                style={{ borderWidth: '1.08px' }}
              >
                <ul className="flex items-center text-[15px] !font-light">
                  {currencies.map((item, index) => (
                    <li
                      key={item}
                      className={`flex items-center transition-all duration-500 ease-in-out ${
                        index === activeIndex ? ' text-white' : 'text-[#7e7e7e]'
                      }`}
                    >
                      <span>{item}</span>
                      {index < currencies.length - 1 && (
                        <span className="mx-5 text-[#7e7e7e] text-[20px]">·</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
              <h2 className="text-[150px] text-[#505050] leading-none mt-0 ml-[15px]">ВАЛЮТ</h2>
            </div>
          </div>

          <p className="text-[#FFFFFFB2] text-[20px] !font-[300] mt-[30px] text-center px-4">
            Удобный сервис для моментального обмена валют с прозрачными условиями, личным кабинетом
            и системой лояльности
          </p>

          <div className="flex gap-[10px] mt-[45px]">
            <a
              href=""
              className="w-[260px] h-[70px] text-[15px] text-white rounded-[55px] flex items-center justify-center font-light"
              style={{
                backdropFilter: 'blur(23.2px)',
                WebkitBackdropFilter: 'blur(23.2px)',
                backgroundColor: 'rgba(255,255,255,0.08)',
              }}
            >
              Поддержка
            </a>

            <a
              href=""
              className="w-[260px] h-[70px] text-[15px] bg-white rounded-[55px] flex gap-[18px] items-center justify-center !font-light"
            >
              Заказать обмен <img src="/icon/arrow-Icon.svg" alt="" />
            </a>
          </div>
        </main>
        <div className="w-full flex justify-between items-center px-4">
          <div className="flex gap-[10px] pl-[30px]">
            <button
              className="group flex justify-center items-center w-[38px] h-[38px] rounded-[32.66px] border border-[#383838] bg-white/10 backdrop-blur-[66.62px]"
              style={{ transform: 'rotate(-90deg)' }}
            >
              <AiOutlineArrowRight
                className="text-[#383838] transition duration-300 group-hover:text-white"
                size={17}
              />
            </button>
            <button className="group flex justify-center items-center rotate-90 w-[38px] h-[38px] rounded-[32.66px] border border-[#383838] bg-white/10 backdrop-blur-[66.62px]">
              <AiOutlineArrowRight
                className="text-[#383838] transition duration-300 group-hover:text-white"
                size={17}
              />
            </button>
          </div>
          <LineMove percent={10} />
          <p className="text-[#4d4d4d] z-50 text-[15px] !font-light">2025-2026</p>
        </div>
      </div>
      <section className="mt-[110px] px-6 max-w-[2240px] mx-auto w-full">
        <div className="flex items-center justify-center flex-wrap gap-8 w-full">
          <h2 className="text-[57px] text-white mr-[80px] flex-shrink-0 ml-[40px]">
            О нашей компании
          </h2>
          <p className="text-[20px] text-[#4b4b4b] font-light mr-[40px] flex-shrink-0">Мы про:</p>
          <div className="flex gap-[10px] flex-wrap flex-grow justify-center min-w-[280px]">
            <div className="w-full sm:w-auto h-[57px] bg-white/10 backdrop-blur-[121px] font-light text-[16px] text-white border border-[#383838] rounded-[48px] flex items-center justify-center px-6 hover:bg-white hover:text-black transition-colors duration-300">
              Безопасность
            </div>
            <div className="w-full sm:w-auto h-[57px] bg-white/10 backdrop-blur-[121px] font-light text-[16px] text-white border border-[#383838] rounded-[48px] flex items-center justify-center px-6 hover:bg-white hover:text-black transition-colors duration-300">
              Скорость
            </div>
            <div className="w-full sm:w-auto h-[57px] bg-white/10 backdrop-blur-[121px] font-light text-[16px] text-white border border-[#383838] rounded-[48px] flex items-center justify-center px-6 hover:bg-white hover:text-black transition-colors duration-300">
              Выгоду
            </div>
            <div className="w-full sm:w-auto h-[57px] bg-white/10 backdrop-blur-[121px] font-light text-[16px] text-white border border-[#383838] rounded-[48px] flex items-center justify-center px-6 hover:bg-white hover:text-black transition-colors duration-300">
              Честность
            </div>
          </div>
        </div>

        <div className="flex gap-[30px] items-center justify-center flex-wrap mt-[40px] w-full">
          <div
            className="w-full sm:flex-[0_0_65%] h-[350px] rounded-[55px] bg-[#0f0f0f] backdrop-blur-md bg-no-repeat bg-center bg-cover pt-[30px] pl-[30px]"
            style={{ backgroundImage: 'url(/img/bg-block.svg)' }}
          >
            <div className="flex items-center gap-[20px]">
              <div className="w-[47px] h-[47px] rounded-[55px] border border-[#383838] !bg-white bg-opacity-0 backdrop-blur-[112.2px] flex items-center justify-center">
                <img src="/img/Vector-Photoroom1.svg" alt="Logo" />
              </div>
              <div className="leading-none text-white">
                <p className="text-[20px] font-bold m-0 p-0">PENGUIN</p>
                <p className="text-[13px] font-[300] m-0 p-0">Exchange</p>
              </div>
            </div>
            <p className="text-white text-[34px] leading-[1] mt-[45px]">
              Работаем по всей
              <br />
              Швейцарии
            </p>

            <p className="text-[#FFFFFFB2] font-light text-[20px] mt-[30px]">
              Работаем по всей Швейцарии <br />— в любом городе, онлайн и офлайн.
            </p>
          </div>
          <div className="w-full sm:flex-[0_0_30%] h-[350px] rounded-[55px] bg-[#26A17B] pt-[30px] pl-[30px] flex flex-col items-start">
            <img src="/icon/ico-verif.png" alt="Logo" />
            <p className="text-white text-[34px] leading-[1] mt-[45px]">
              Мы ценим вашу <br /> безопасность
            </p>

            <p className="text-[#FFFFFFB2] font-light text-[20px] mt-[30px]">
              Все операции безопасны <br /> для вас и шифруются
            </p>
          </div>
        </div>

        <div className="flex gap-[30px] items-center justify-center flex-wrap mt-[30px] w-full">
          <div className="w-full sm:flex-[0_0_30%] h-[350px] rounded-[55px] bg-[#D02001] pt-[30px] pl-[30px] flex flex-col items-start">
            <img src="/icon/clock-icon.png" alt="Logo" />
            <p className="text-white text-[34px] leading-[1] mt-[45px]">Обмен в 3 шага</p>

            <p className="text-[#FFFFFFB2] font-light text-[20px] mt-[30px]">
              Мы обеспечиваем безопасные <br /> и надёжные транзакции использованием различных
              популярных способов оплаты.
            </p>
          </div>
          <div
            className="w-full sm:flex-[0_0_65%] h-[350px] rounded-[55px] bg-[#0f0f0f] backdrop-blur-md bg-no-repeat bg-center bg-cover pt-[30px] pl-[30px]"
            style={{ backgroundImage: 'url(/img/bg-blockj-bigpng.png)' }}
          >
            <div className="flex items-center gap-[20px]">
              <div className="w-[47px] h-[47px] rounded-[55px] border border-[#383838] !bg-white bg-opacity-0 backdrop-blur-[112.2px] flex items-center justify-center">
                <img src="/img/Vector-Photoroom1.svg" alt="Logo" />
              </div>
              <div className="leading-none text-white">
                <p className="text-[20px] font-bold m-0 p-0">PENGUIN</p>
                <p className="text-[13px] font-[300] m-0 p-0">Exchange</p>
              </div>
            </div>
            <p className="text-white text-[34px] leading-[1] mt-[45px]">
              Команда — знает свое дело
            </p>

            <p className="text-[#FFFFFFB2] font-light text-[20px] mt-[30px] leading-[1.4]">
              Уже несколько лет мы помогаем частным клиентам <br /> и бизнесу обменивать валюту по
              честным курсам, с понятной <br /> комиссией и человеческим подходом. Выбирайте Penguin{' '}
              <br /> Exchange — и ваша сделка будет безопасной и надёжной.
            </p>
          </div>
        </div>
        <div className="w-full flex justify-between items-center px-4 mt-[60px]">
          <div className="flex gap-[10px] pl-[30px]">
            <button
              className="group flex justify-center items-center w-[38px] h-[38px] rounded-[32.66px] border border-[#383838] bg-white/10 backdrop-blur-[66.62px]"
              style={{ transform: 'rotate(-90deg)' }}
            >
              <AiOutlineArrowRight
                className="text-[#383838] transition duration-300 group-hover:text-white"
                size={17}
              />
            </button>
            <button className="group flex justify-center items-center rotate-90 w-[38px] h-[38px] rounded-[32.66px] border border-[#383838] bg-white/10 backdrop-blur-[66.62px]">
              <AiOutlineArrowRight
                className="text-[#383838] transition duration-300 group-hover:text-white"
                size={17}
              />
            </button>
          </div>
          <LineMove percent={55} />
          <p className="text-[#4d4d4d] z-50 text-[15px] !font-light">2025-2026</p>
        </div>
      </section>
      <section className="px-[50px] mt-[110px]">
        <div className="relative overflow-hidden w-full h-[57px] bg-white/10 backdrop-blur-[121px] border border-[#383838] rounded-[48px] flex items-center">
          <div className="flex whitespace-nowrap animate-marquee">
            {[...currencies, ...currencies, ...currencies, ...currencies].map((item, index) => (
              <div key={index} className="flex items-center text-[15px] !font-light mx-2">
                <span className={'text-[#7e7e7e]'}>{item}</span>
                <span className="mx-5 text-[#7e7e7e] text-[20px]">·</span>
              </div>
            ))}
          </div>
          <div className="flex whitespace-nowrap animate-marquee">
            {[...currencies, ...currencies, ...currencies, ...currencies].map((item, index) => (
              <div key={index} className="flex items-center text-[15px] !font-light mx-[8px]">
                <span className={'text-[#7e7e7e]'}>{item}</span>
                <span className="mx-5 text-[#7e7e7e] text-[20px]">·</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex gap-[30px]">
          <div className="max-w-[440px] w-full h-[345px] bg-[#0f0f0f] backdrop-blur-md bg-no-repeat bg-center bg-cover rounded-[55px] px-[40px] pt-[40px]">
            {' '}
            <p className="text-[#7e7e7e] !font-light text-[20px] ">Работаем с</p>{' '}
            <h3 className="text-white text-[57px] ">BINANCE P2P</h3>
            <img src="/img/binance-p2p.svg" alt="" className="mt-[10px]" />
          </div>
          <div className="max-w-[440px] w-full h-[345px] bg-[#0f0f0f] backdrop-blur-md bg-no-repeat bg-center bg-cover rounded-[55px]  pt-[40px]">
            <p className="text-[#7e7e7e] !font-light text-[20px]  px-[40px]">Успешных обменов с</p>{' '}
            <h3 className="text-white text-[57px] px-[40px]">более 2000</h3>
            <img src="/img/trade-crypto.svg" alt="" className="mt-[10px]" />
          </div>
          <div className="max-w-[440px] w-full h-[345px] bg-[#0f0f0f] backdrop-blur-md bg-no-repeat bg-center bg-cover rounded-[55px]"></div>
        </div>
      </section>
    </>
  );
}
