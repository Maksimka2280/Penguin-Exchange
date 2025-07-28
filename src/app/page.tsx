'use client';
import { CryptoVal } from '@/components/shared/modals/cryptoValuta';
import LineMove from '@/components/ui/line-move/line-move';
import { useEffect, useState } from 'react';
import { AiOutlineArrowRight } from 'react-icons/ai';
import { Feedback } from '@/components/shared/Feedback/Feedback';
import { Footer } from '@/components/shared/Footer/Footer';
import { fetchMarketData } from '@/api/exchangeRate';

const pairs = [
  { symbol: 'USDTUSD', label: 'USD / USDT' },
  { symbol: 'EURUSDT', label: 'EUR / USDT' },
  { symbol: 'CHFUSDT', label: 'CHF / USDT' },
  { symbol: 'UAHUSDT', label: 'UAH / USDT' },
];
const buttons = ['Безопасность', 'Скорость', 'Выгоду', 'Честность'];
export default function Home() {
  const currencies = ['USDT', 'ETH', 'CHF', 'USD', 'EUR'];
  const [activeIndex, setActiveIndex] = useState(0);

  const [data, setData] = useState<{ name: string; price: string; change: number }[]>([]);

  useEffect(() => {
    const loadData = async () => {
      const result = await fetchMarketData(pairs);
      setData(result);
    };

    void loadData();
    const interval = setInterval(loadData, 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % currencies.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [currencies.length]);
  const buttonsDouble = [...buttons, ...buttons];
  const [sendCurrency, setSendCurrency] = useState('USDT');
  const [receiveCurrency, setReceiveCurrency] = useState('USDT');
  const [sendAmount, setSendAmount] = useState('');
  const [receiveAmount, setReceiveAmount] = useState('');
  const [price, setPrice] = useState<number | null>(null);
  async function fetchPrice(pair: string): Promise<number | null> {
    try {
      const res = await fetch(`https://api.binance.com/api/v3/ticker/price?symbol=${pair}`);
      const data: BinancePriceResponse = await res.json();
      return data?.price ? parseFloat(data.price) : null;
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error('Ошибка при запросе данных:', error.message);
      } else {
        console.error('Неизвестная ошибка');
      }
      return null;
    }
  }

  useEffect(() => {
    const fetchRates = async () => {
      if (!sendCurrency || !receiveCurrency) return;
      if (sendCurrency === receiveCurrency) {
        setPrice(1);
        return;
      }

      const pair = (sendCurrency + receiveCurrency).toUpperCase();

      try {
        const p = await fetchPrice(pair);
        if (p) {
          setPrice(p);
        } else {
          const reversePair = (receiveCurrency + sendCurrency).toUpperCase();
          const rp = await fetchPrice(reversePair);
          if (rp) {
            setPrice(1 / rp);
          } else {
            setPrice(null);
          }
        }
      } catch (error) {
        console.error('Ошибка при получении курса:', error);
        setPrice(null); // Обработка ошибки
      }
    };

    void fetchRates();
  }, [sendCurrency, receiveCurrency]);
  useEffect(() => {
    if (!price || !sendAmount) {
      setReceiveAmount('');
      return;
    }
    const amountNum = parseFloat(sendAmount.replace(/,/g, ''));
    if (isNaN(amountNum)) {
      setReceiveAmount('');
      return;
    }
    setReceiveAmount((amountNum * price).toFixed(6));
  }, [sendAmount, price]);
  const [rate, setRate] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const fetchRate = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        'https://api.coingecko.com/api/v3/simple/price?ids=tether&vs_currencies=usd',
      );
      const data: CoinGeckoResponse = await response.json();
      if (data?.tether?.usd) {
        setRate(data.tether.usd);
      }
    } catch (error) {
      console.error('Ошибка получения курса USDT → USD:', error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    void fetchRate();
  }, []);
  const handleScroll = (direction: 'up' | 'down') => {
    const scrollAmount = window.innerHeight * 1;

    window.scrollBy({
      top: direction === 'up' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <>
      <div className="relative min-h-screen">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(\'/img/backroundImg.png\')',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        />

        <main
          className="main-content relative z-10 flex flex-col items-center justify-center min-h-screen
  animate-fadeInUp
  "
        >
          <div className="flex flex-col sm:flex-row items-center sm:items-end" id="main">
            <h1
              className="text-white text-[76px] sm:text-[100px] 2xl:text-[270px] xl:text-[200px] leading-none
   
      "
            >
              ОБМЕН
            </h1>
            <div className="flex flex-col pb-[17px] ">
              <div
                className="max-w-[500px] w-full h-[57px] hidden xl:flex bg-white/10 backdrop-blur-[121px] border border-[#383838] rounded-[48px] ml-[30px] flex items-center justify-center px-6"
                style={{ borderWidth: '1.08px' }}
              >
                <ul className="flex items-center text-[15px] font-light">
                  {currencies.map((item, index) => (
                    <li
                      key={item}
                      className={`flex items-center transition-colors duration-500 ease-in-out cursor-pointer
                ${index === activeIndex ? 'text-white animate-pulse' : 'text-[#7e7e7e]'}
                hover:text-white hover:scale-105
              `}
                    >
                      <span>{item}</span>
                      {index < currencies.length - 1 && (
                        <span className="mx-5 text-[#7e7e7e] text-[20px] animate-fadeInDot">·</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
              <h2
                className="text-[76px] 2xl:text-center sm:text-[60px] 2xl:text-[150px] xl:text-[100px] text-[#505050] leading-none mt-0 ml-[15px]
       
      "
              >
                ВАЛЮТ
              </h2>
            </div>
          </div>

          <p
            className="text-[#FFFFFFB2] sm:text-[15px] xl:text-[18px] sm:w-[700px] text-[12px] !font-[300] sm:mt-[30px] mt-[15px] text-center px-4
   
  "
          >
            Удобный сервис для моментального обмена валют с прозрачными условиями, личным кабинетом
            и системой лояльности
          </p>

          <div className="flex gap-[10px] sm:mt-[45px] mt-[25px] ">
            <a
              href=""
              className="sm:w-[260px] sm:h-[70px] w-[45px] h-[45px] text-[15px] text-white rounded-[55px] flex items-center justify-center font-light
        transition-transform duration-300 hover:scale-105 hover:bg-white/20
      "
              style={{
                backdropFilter: 'blur(23.2px)',
                WebkitBackdropFilter: 'blur(23.2px)',
                backgroundColor: 'rgba(255,255,255,0.08)',
              }}
            >
              <span className="hidden sm:block">Поддержка</span>{' '}
              <span>
                <img src="/icon/device-message.svg" alt="" className="block sm:hidden h-[15px]" />
              </span>
            </a>

            <a
              href="#calc"
              className="sm:w-[260px] w-[190px] sm:h-[70px] h-[45px] sm:text-[15px] text-[12px] bg-white rounded-[55px] flex gap-[18px] items-center justify-center !font-light
        transition-transform duration-300 hover:scale-105 hover:brightness-90
      "
            >
              Заказать обмен <img src="/icon/arrow-Icon.svg" alt="" />
            </a>
          </div>

          <div className="mt-[50px] block xl:hidden animate-fadeInUp animation-delay-[600ms]">
            <ul className="flex items-center text-[15px] font-light ">
              {currencies.map((item, index) => (
                <li
                  key={item}
                  className={`flex items-center transition-colors duration-500 ease-in-out cursor-pointer
            ${index === activeIndex ? 'text-white animate-pulse' : 'text-[#7e7e7e]'}
            hover:text-white hover:scale-105
          `}
                >
                  <span>{item}</span>
                  {index < currencies.length - 1 && (
                    <span className="mx-3 text-[#7e7e7e] text-[20px] animate-fadeInDot">·</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </main>

        <div className="w-full flex flex-col sm:flex-row gap-[40px] !mt-[-200px] sm:!mt-[-0px] sm: z-50  justify-between items-center px-4">
          <div className="flex gap-[10px] sm:pl-[30px] z-50">
            <button
              className="group flex justify-center items-center w-[38px] h-[38px] rounded-[32.66px] border border-[#383838] bg-white/10 backdrop-blur-[66.62px]"
              style={{ transform: 'rotate(-90deg)' }}
            >
              <AiOutlineArrowRight
                className="text-[#383838] transition duration-300 group-hover:text-white"
                size={17}
              />
            </button>

            <button
              onClick={() => handleScroll('down')}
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
      </div>
      <section
        className="sm:mt-[110px] mt-[-10px] px-4 sm:px-6 max-w-[2240px] mx-auto w-full"
        id="our-team"
      >
        <div className="flex items-center justify-center flex-wrap gap-8 w-full">
          <h2 className="text-[30px] sm:text-[57px] text-white mr-[80px] flex-shrink-0 ml-[80px] z-50">
            О нашей компании
          </h2>
          <p className="text-[20px] text-[#4b4b4b] font-light mr-[40px] flex-shrink-0 hidden sm:block">
            Мы про:
          </p>
          <div className="overflow-hidden min-w-[280px] px-[20px] sm:px-0">
            <div
              className={`
          flex gap-[10px]
          sm:flex-wrap sm:justify-center
          whitespace-nowrap
          sm:whitespace-normal
          marquee-animation
        `}
              style={{
                animationDuration: '20s',
                animationTimingFunction: 'linear',
                animationIterationCount: 'infinite',
                animationFillMode: 'forwards',
              }}
            >
              {(typeof window !== 'undefined' && window.innerWidth < 640
                ? buttonsDouble
                : buttons
              ).map((text, i) => (
                <div
                  key={i}
                  className={`
              ${window.innerWidth < 640 ? 'inline-flex shrink-0' : ''}
              w-full sm:w-auto
              h-[57px]
              bg-white/10 backdrop-blur-[121px]
              font-light text-[16px] text-white
              border border-[#383838]
              rounded-[48px]
              flex items-center justify-center
              px-6
              hover:bg-white hover:text-black
              transition-colors duration-300
            `}
                  style={window.innerWidth < 640 ? { minWidth: '250px' } : {}}
                >
                  {text}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-[30px] items-center justify-center flex-wrap mt-[40px] w-full">
          <div
            className="w-full lg:flex-[0_0_65%] h-[350px] lg:rounded-[55px] rounded-[35px] bg-[#0f0f0f] backdrop-blur-md bg-no-repeat bg-center bg-cover lg:pt-[30px] pt-[20px] lg:pl-[30px] pl-[20px]"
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
            <p className="text-white text-[20px] lg:text-[34px] leading-[1] lg:mt-[45px] mt-[20px]">
              Работаем по всей
              <br />
              Швейцарии
            </p>

            <p className="text-[#FFFFFFB2] font-light lg:text-[20px] text-[11px] lg:mt-[30px] mt-[15px]">
              Работаем по всей Швейцарии <br />— в любом городе, онлайн и офлайн.
            </p>
          </div>
          <div className="w-full lg:flex-[0_0_30%] lg:h-[350px] h-[195px] rounded-[35px] lg:rounded-[55px] bg-[#26A17B] lg:pt-[30px] pt-[20px] lg:pl-[30px] pl-[20px] flex flex-col items-start">
            <img src="/icon/ico-verif.png" alt="Logo" />
            <p className="text-white lg:text-[34px] text-[20px] leading-[1] lg:mt-[45px] mt-[15px]">
              Мы ценим вашу <br /> безопасность
            </p>

            <p className="text-[#FFFFFFB2] font-light lg:text-[20px] text-[12px] lg:mt-[30px] mt-[10px]">
              Все операции безопасны <br /> для вас и шифруются
            </p>
          </div>
        </div>

        <div className="flex gap-[30px] items-center justify-center flex-wrap mt-[30px] w-full">
          <div className="w-full lg:flex-[0_0_30%] lg:h-[350px] h-[195px] lg:rounded-[55px] rounded-[35px] bg-[#D02001] lg:pt-[30px] pt-[20px] lg:pl-[30px] pl-[20px] flex flex-col items-start">
            <img src="/icon/clock-icon.png" alt="Logo" />
            <p className="text-white lg:text-[34px] text-[20px] leading-[1] lg:mt-[45px] mt-[15px]">
              Обмен в 3 шага
            </p>

            <p className="text-[#FFFFFFB2] font-light lg:text-[20px] text-[12px] lg:mt-[30px] mt-[10px]">
              Мы обеспечиваем безопасные
              <br className="hidden lg:block" />
              и надёжные
              <br className="block lg:hidden" /> транзакции использованием различных
              <br className="block lg:hidden" />
              популярных способов оплаты.
            </p>
          </div>
          <div className="w-full lg:flex-[0_0_65%] h-[350px] lg:rounded-[55px] bg-responsive  rounded-[35px] bg-[#0f0f0f] backdrop-blur-md bg-no-repeat bg-center bg-cover lg:pt-[30px] pt-[20px] lg:pl-[30px] pl-[20px]">
            <div className="flex items-center gap-[20px]">
              <div className="w-[47px] h-[47px] rounded-[55px] border border-[#383838] !bg-white bg-opacity-0 backdrop-blur-[112.2px] flex items-center justify-center">
                <img src="/img/Vector-Photoroom1.svg" alt="Logo" />
              </div>
              <div className="leading-none text-white">
                <p className="text-[20px] font-bold m-0 p-0">PENGUIN</p>
                <p className="text-[13px] font-[300] m-0 p-0">Exchange</p>
              </div>
            </div>
            <p className="text-white text-[20px] lg:text-[34px] leading-[1] lg:mt-[45px] mt-[20px]">
              Команда — знает свое дело
            </p>

            <p className="text-[#FFFFFFB2] font-light lg:text-[20px] text-[11px] lg:mt-[30px] mt-[15px] leading-[1.4]">
              Уже несколько лет мы помогаем частным клиентам <br className="hidden lg:block" /> и
              бизнесу обменивать валюту по честным курсам, с понятной{' '}
              <br className="hidden sm:block" /> комиссией и человеческим подходом. Выбирайте
              Penguin <br className="hidden sm:block" /> Exchange — и ваша сделка будет безопасной и
              надёжной.
            </p>
          </div>
        </div>
        <div className="w-full flex flex-col sm:flex-row gap-[40px] mt-[40px]   z-50  justify-between items-center px-4">
          <div className="flex gap-[10px] sm:pl-[30px] z-50">
            <button
              onClick={() => handleScroll('up')}
              className="group flex justify-center items-center w-[38px] h-[38px] rounded-[32.66px] border border-[#383838] bg-white/10 backdrop-blur-[66.62px]"
              style={{ transform: 'rotate(-90deg)' }}
            >
              <AiOutlineArrowRight
                className="text-[#383838] transition duration-300 group-hover:text-white"
                size={17}
              />
            </button>

            <button
              onClick={() => handleScroll('down')}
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
      </section>
      <section className="sm:px-[50px] px-[20px] mt-[110px]">
        <div className="relative overflow-hidden w-full h-[45px] sm:h-[57px] bg-white/10 backdrop-blur-[121px] border border-[#383838] rounded-[48px] flex items-center">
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
        <div className="flex flex-wrap lg:flex-nowrap gap-[30px] mt-[50px]">
          <div className="w-full sm:h-[345px] h-[235px] bg-[#0f0f0f] backdrop-blur-md bg-no-repeat bg-center bg-cover rounded-[55px] sm:px-[40px] sm:pt-[40px] px-[30px] pt-[30px]">
            <p className="text-[#7e7e7e] !font-light sm:text-[20px] text-[11px] ">Работаем с</p>
            <h3 className="text-white sm:text-[52px] text-[30px] ">BINANCE P2P</h3>
            <img src="/img/binance-p2p.svg" alt="" className="mt-[10px] " />
          </div>
          <div className="w-full  h-[275px] sm:h-[345px] bg-[#0f0f0f] backdrop-blur-md bg-no-repeat bg-center bg-cover rounded-[55px] sm:pt-[40px] pt-[30px]">
            <p className="text-[#7e7e7e] !font-light sm:text-[20px] text-[11px] px-[40px] whitespace-nowrap">
              Успешных обменов с
            </p>
            <h3 className="text-white sm:text-[52px] text-[30px] px-[40px]">более 2000</h3>
            <img
              src="/img/trade-crypto.svg"
              alt=""
              className="mt-[15px] sm:mt-[10px] block mx-auto"
            />
          </div>
          <div className="w-full h-[275px] sm:h-[345px] bg-[#0f0f0f] backdrop-blur-md bg-no-repeat bg-center bg-cover rounded-[55px] sm:px-[40px] sm:pt-[40px] px-[30px] pt-[30px]">
            <p className="text-[#7e7e7e] !font-light sm:text-[20px] text-[11px] whitespace-nowrap">
              Среднее время сделки
            </p>
            <h3 className="text-white sm:text-[52px] text-[30px]">15 минут</h3>
            <img src="/img/end-ordder.png" alt="" className="mt-[20px] " />
          </div>
        </div>
        <div className="w-full flex flex-col sm:flex-row gap-[40px] mt-[40px]   z-50  justify-between items-center px-4">
          <div className="flex gap-[10px] sm:pl-[30px] z-50">
            <button
              onClick={() => handleScroll('up')}
              className="group flex justify-center items-center w-[38px] h-[38px] rounded-[32.66px] border border-[#383838] bg-white/10 backdrop-blur-[66.62px]"
              style={{ transform: 'rotate(-90deg)' }}
            >
              <AiOutlineArrowRight
                className="text-[#383838] transition duration-300 group-hover:text-white"
                size={17}
              />
            </button>

            <button
              onClick={() => handleScroll('down')}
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
      </section>
      <section className="flex justify-center items-center mt-[110px]" id="calc">
        <div className="px-[10px] xl:px-[40px] w-full">
          <div
            className="w-full h-[540px] rounded-[55px] bg-[#16161673]  px-[20px] xl:px-[40px] pt-[25px] "
            style={{
              border: '1px solid',
              borderImageSource:
                'linear-gradient(90.68deg, #383838 -0.95%, rgba(56, 56, 56, 0) 43.07%), linear-gradient(89.41deg, rgba(56, 56, 56, 0) 57.17%, #383838 101.31%)',
              borderImageSlice: 1,
            }}
          >
            <div className="flex flex-col-reverse xl:flex-row items-center justify-between">
              <h4 className="xl:text-[57px] text-[30px] text-white">Калькулятор</h4>
              <div className="flex gap-[35px] items-center">
                <p className="text-[#FFFFFFB2] text-[20px] !font-light hidden xl:block">
                  Смотреть инструкцию
                </p>
                <button className="group flex justify-center items-center rotate-90 w-[45px] h-[45px] xl:w-[38px] xl:h-[38px] rounded-[32.66px] border border-[#383838] bg-white/10 backdrop-blur-[66.62px]">
                  <img
                    src="/img/Icontricutnyk.png"
                    alt=""
                    style={{ transform: 'rotate(-90deg)' }}
                  />
                </button>
              </div>
            </div>
            <div className="flex justify-center">
              <div
                className="max-w-[1700px] w-full h-[350px] rounded-[39px] flex flex-col mt-[40px]
               bg-none xl:bg-[url('/img/Rectangle4805.png')] bg-cover bg-center bg-no-repeat"
              >
                <div className="flex justify-between w-full max-w-[1000px] pl-[270px] text-[20px] pt-[20px] pb-[15px] hidden xl:flex">
                  <p className="font-light text-[#999999]">Отправляю</p>
                  <p className="font-light text-[#999999]">Получаю</p>
                </div>
                <div className="flex flex-col xl:flex-row justify-center items-center gap-[40px]">
                  <div className="bg-[#000000] max-w-[500px] 2xl:max-w-[690px] w-full h-[85px] xl:h-[147px] rounded-[28px] px-4 xl:px-0 xl:pl-12 flex items-center justify-between">
                    <div className="flex flex-col xl:flex-row xl:items-center">
                      <p className="text-[#999999] text-[12px] font-light xl:hidden mb-1">
                        Отправляю
                      </p>
                      <input
                        type="number"
                        value={sendAmount}
                        onChange={e => setSendAmount(e.target.value)}
                        className="h-[30px] xl:h-[43px] w-full max-w-[180px] xl:max-w-[330px] text-white text-[30px] xl:text-[45px] font-medium bg-transparent xl:bg-[#000000] focus:outline-none focus:border-none appearance-none 
      [&::-webkit-outer-spin-button]:appearance-none 
      [&::-webkit-inner-spin-button]:appearance-none 
      placeholder-white"
                        placeholder="1,000,000.00"
                      />
                    </div>
                    <div className="pr-0 xl:pr-[80px]">
                      <CryptoVal
                        selected={sendCurrency}
                        onChange={setSendCurrency}
                        chevronColor="white"
                      />
                    </div>
                  </div>

                  <button
                    className="xl:w-[95px] xl:h-[95px] w-[20px] h-[20px] mt-[10px] xl:mt-0 xl:bg-[#222222] absolute rounded-[55px] flex justify-center items-center"
                    onClick={() => {
                      // swap валют и сумму
                      setSendCurrency(receiveCurrency);
                      setReceiveCurrency(sendCurrency);
                      setSendAmount(receiveAmount);
                      setReceiveAmount(sendAmount);
                    }}
                  >
                    <img src="/img/arrow-swap-horizontal.svg" alt="" />
                  </button>
                  <div className="bg-white max-w-[500px] 2xl:max-w-[690px] w-full h-[85px] xl:h-[147px] rounded-[28px] px-4 xl:px-12 flex items-center justify-between">
                    <div className="flex flex-col xl:flex-row xl:items-center">
                      <p className="text-[#999999] text-[12px] font-light xl:hidden mb-1">
                        Получаю
                      </p>
                      <input
                        type="number"
                        value={receiveAmount}
                        readOnly
                        className="h-[30px] xl:h-[43px] w-full max-w-[180px] xl:max-w-[330px] text-black text-[30px] xl:text-[45px] font-medium bg-transparent xl:bg-white focus:outline-none focus:border-none appearance-none 
        [&::-webkit-outer-spin-button]:appearance-none 
        [&::-webkit-inner-spin-button]:appearance-none 
        placeholder-black"
                        placeholder="1,000,000.00"
                      />
                    </div>
                    <CryptoVal
                      selected={receiveCurrency}
                      onChange={setReceiveCurrency}
                      chevronColor="black"
                    />
                  </div>
                </div>
                <div className="flex flex-col xl:flex-row justify-center items-center xl:px-[30px] px-[15px] pt-[30px]">
                  <div className="flex justify-center gap-[15px] w-full">
                    <div className="relative !w-full max-w-[520px] h-[45px] xl:h-[60px] border border-[#FFFFFF4D] rounded-[55px] flex items-center">
                      <img
                        src="/icon/p2p.svg"
                        alt=""
                        className="ml-[10px] xl:ml-[20px] w-4 xl:w-6 xl:h-6"
                      />
                      <div className="w-full flex justify-center">
                        <p className="text-white font-light text-[12px] xl:text-[20px]">
                          1 USDT ={' '}
                          <span className="font-bold">
                            {rate ? `${rate.toFixed(4)} USD` : '...'}
                          </span>
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={fetchRate}
                      disabled={loading}
                      className="flex justify-center items-center rounded-[55px] border border-[#FFFFFF4D] bg-transparent h-[45px] w-[170px] xl:w-[60px] xl:h-[60px] xl:bg-[#2c2c2c] hover:bg-[#3a3a3a] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <img src="/icon/repeat.svg" alt="Обновить" className="w-4" />
                      <span className="ml-2 text-white text-[11px] xl:hidden">Обновить</span>
                    </button>
                  </div>
                  <div className="flex justify-center gap-[13px] w-full mt-[20px] xl:mt-0">
                    <div>
                      <a
                        href=""
                        className="lg:w-[260px] lg:h-[50px] xl:h-[70px] w-[45px] h-[45px] text-[15px] text-white rounded-[55px] flex items-center justify-center font-light"
                        style={{
                          backdropFilter: 'blur(23.2px)',
                          WebkitBackdropFilter: 'blur(23.2px)',
                          backgroundColor: 'rgba(255,255,255,0.08)',
                        }}
                      >
                        <span className="hidden lg:block">Поддержка</span>{' '}
                        <span>
                          <img
                            src="/icon/device-message.svg"
                            alt=""
                            className="block sm:hidden h-[15px]"
                          />
                        </span>
                      </a>
                    </div>
                    <div>
                      <a
                        href=""
                        className="w-[215px] lg:w-[285px] lg:h-[50px] xl:h-[70px] h-[45px] xl:text-[20px] text-[11px] lg:text-[16px]  font-light text-black rounded-[55px] flex items-center justify-center bg-white  tracking-wide "
                      >
                        Заказать обмен
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            className="w-full h-[480px] rounded-[55px] px-[40px] sm:pt-[25px] mt-[80px]
             bg-transparent border-none 
             lg:bg-[#16161673] lg:border"
            style={{
              borderImageSource:
                'linear-gradient(90.68deg, #383838 -0.95%, rgba(56, 56, 56, 0) 43.07%), linear-gradient(89.41deg, rgba(56, 56, 56, 0) 57.17%, #383838 101.31%)',
              borderImageSlice: 1,
            }}
          >
            <div className="flex justify-center sm:justify-between items-center">
              <h4 className="sm:text-[57px] text-[30px] text-white whitespace-nowrap">
                Рыночный тренд
              </h4>
              <a
                href="#calc"
                className="relative inline-block text-white text-[20px] font-sans font-light hidden sm:inline-block"
              >
                Заказать обмен
                <span className="absolute left-0 -bottom-1 w-full border-b border-dashed border-white/50"></span>
              </a>
            </div>
            <div className="flex gap-[70px] mt-[35px]">
              <div className="w-full max-w-[650px] text-white rounded-lg text-sm">
                <div className="grid grid-cols-3 pb-2 mb-2 text-[#535353] text-[11px] sm:text-[20px] font-light">
                  <p className="font-light">Название</p>
                  <p className="font-light text-center sm:text-left">
                    Последняя
                    <br className="block sm:hidden" />
                    цена
                  </p>
                  <p className="font-light pl-[30px] sm:pl-0">24-часовое изменение</p>
                </div>

                {data.map((item, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-3 py-0 sm:py-[8px] items-center text-[11px] lg:text-[18px]"
                  >
                    <div className="text-white/90">{item.name}</div>
                    <div className=" pl-7 sm:pl-[50px]">{item.price}</div>
                    <div className="grid grid-cols-[1fr_auto] items-center pl-[40px] sm:pl-0">
                      <span className={item.change >= 0 ? 'text-[#26A17B]' : 'text-[#D02001]'}>
                        {Math.abs(item.change).toFixed(3)}%
                      </span>
                      <img
                        src={item.change >= 0 ? '/icon/up-arrow.svg' : '/icon/ddown-arrow.svg'}
                        alt="change-icon"
                        className="w-[16px] h-[16px] mr-[7px] hidden sm:block"
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="w-full max-w-[650px] text-white rounded-lg text-sm hidden sm:block">
                <div className="grid grid-cols-3 pb-2 mb-2 text-[#535353] text-[20px] font-light">
                  <p className="font-light">Название</p>
                  <p className="font-light">Последняя цена</p>
                  <p className="font-light">24-часовое изменение</p>
                </div>

                {data.map((item, idx) => (
                  <div key={idx} className="grid grid-cols-3 py-[8px] items-center text-[18px]">
                    <div className="text-white/90">{item.name}</div>
                    <div className="pl-[50px]">{item.price}</div>
                    <div className="grid grid-cols-[1fr_auto] items-center">
                      <span className={item.change >= 0 ? 'text-[#26A17B]' : 'text-[#D02001]'}>
                        {Math.abs(item.change).toFixed(3)}%
                      </span>
                      <img
                        src={item.change >= 0 ? '/icon/up-arrow.svg' : '/icon/ddown-arrow.svg'}
                        alt="change-icon"
                        className="w-[16px] h-[16px] mr-[7px]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="w-full flex flex-col sm:flex-row gap-[40px] mt-[40px]   z-50  justify-between items-center px-4">
        <div className="flex gap-[10px] sm:pl-[30px] z-50">
          <button
            onClick={() => handleScroll('up')}
            className="group flex justify-center items-center w-[38px] h-[38px] rounded-[32.66px] border border-[#383838] bg-white/10 backdrop-blur-[66.62px]"
            style={{ transform: 'rotate(-90deg)' }}
          >
            <AiOutlineArrowRight
              className="text-[#383838] transition duration-300 group-hover:text-white"
              size={17}
            />
          </button>

          <button
            onClick={() => handleScroll('down')}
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
      <section className="sm:px-[40px] px-[10px] mt-[110px] " id="feedback">
        <div>
          <h4 className="text-white lg:text-[57px] text-[30px] text-center lg:text-left">Отзывы</h4>

          <div
            className="flex gap-[20px] overflow-x-auto sm:overflow-visible sm:flex-wrap sm:justify-center mt-[40px] px-[20px] sm:px-0 scrollbar-hide"
            style={{
              WebkitOverflowScrolling: 'touch',
            }}
          >
            {Array(10)
              .fill(0)
              .map((_, i) => (
                <div key={i} className="shrink-0">
                  <Feedback />
                </div>
              ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
