'use client';
import { ReferalsMModal } from '@/components/shared/modals/ReferrralsModal/ReferrralsModal';
import { TradeModal } from '@/components/shared/modals/Trade-modal/Trade-modal';
import { Referals } from '@/components/shared/referals/referals';
import { Trade } from '@/components/shared/Tradecomp/Tradecomp';
import { useState } from 'react';

export default function Profile() {
  const [showPassword, setShowPassword] = useState(false);
  const togglePassword = () => setShowPassword(prev => !prev);
  const [modalOpen, setModalOpen] = useState(false);
  const [referals, setReferalls] = useState(false);
  return (
    <>
      <div className="px-[30px] mt-[60px]">
        <div className="flex flex-col xl:flex-row gap-[30px] mb-[30px]">
          <div
            className="flex-1 h-[350px] border rounded-[55px] backdrop-blur-[112.2px] px-[20px] py-[20px]"
            style={{ borderColor: '#383838', backgroundColor: 'rgba(255,255,255,0.05)' }}
          >
            <div className="flex gap-[20px] items-center">
              <div>
                <img src="/img/image.png" alt="" className="h-12 sm:h-16" />
              </div>
              <div>
                <p className="text-white text-[20px] sm:text-[25px]">Марина</p>
                <p className="text-[#FFFFFFB2] font-light text-[11px] sm:text-[15px]">Женева</p>
              </div>
              <img src="/icon/edit.svg" alt="" className="ml-auto" />
            </div>

            <form action="" className="flex flex-col gap-[10px] mt-[20px]">
              {' '}
              <div className="relative max-w-[580px] w-full">
                <img
                  src="/icon/phone-icon.svg"
                  alt="icon"
                  className="absolute left-6 top-1/2 transform -translate-y-1/2 w-[15px] h-[15px]"
                />
                <input
                  type="number"
                  className="bg-[#373737] w-full h-[70px] pl-14 pr-6 rounded-[55px] border border-[#555555] text-[#858585] placeholder:text-[#858585] focus:outline-none focus:border-transparent"
                  placeholder="Номер телефона"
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
            </form>
          </div>

          <div
            className="flex-[2] h-[350px] border rounded-[55px] backdrop-blur-[112.2px]  px-[20px] py-[20px]"
            style={{ borderColor: '#383838', backgroundColor: 'rgba(255,255,255,0.05)' }}
          >
            <div>
              <div className="flex items-end justify-between w-full pl-4">
                <div className="flex flex-col gap-0">
                  <p className="sm:text-[25px] text-[20px] text-white">История обменов</p>
                  <p className="text-[#FFFFFFB2] sm:text-[15px] text-[12px]">
                    Посмотрите ваши последние обмены
                  </p>
                </div>
                <img
                  src="/icon/arrow-treck.svg"
                  alt=""
                  className="pb-6 pr-2 hidden sm:block cursor-pointer"
                  onClick={() => setModalOpen(true)}
                />
              </div>
            </div>
            <div className="flex flex-wrap lg:flex-nowrap gap-6 mt-[20px]">
              <Trade />
              <Trade />
              <Trade />
            </div>
          </div>

          <div
            className="w-full xl:w-[210px] h-[350px] rounded-[55px] backdrop-blur-[112.2px] px-[20px] py-[6px]"
            style={{ backgroundColor: '#0164EB' }}
          >
            <div className="flex flex-col justify-center items-center pt-[10px]">
              <p className="text-[25px] text-white">Рассылка</p>
              <p className="text-[#FFFFFFB2]">Активная</p>
            </div>
            <div className="flex flex-col gap-4 mt-[10px] ">
              <div className="bg-[#3080ef] w-full h-[72px] rounded-[147px] border border-[#ffffff41]"></div>
              <div className="bg-[#3080ef] w-full h-[72px] rounded-[147px] border border-[#ffffff41]"></div>
              <div className="bg-[#3080ef] w-full h-[72px] rounded-[147px] border border-[#ffffff41]"></div>
            </div>
          </div>
        </div>

        <div className="flex flex-col xl:flex-row gap-[30px]">
          <div
            className="flex-[2] h-[325px] border rounded-[55px] backdrop-blur-[112.2px] px-[20px] py-[20px]"
            style={{ borderColor: '#383838', backgroundColor: 'rgba(255,255,255,0.05)' }}
          >
            <div className="flex flex-wrap lg:flex-nowrap w-full gap-[20px] sm:gap-[40px]">
              <div className="w-full h-[84px] sm:h-[280px] flex sm:justify-center sm:items-center bg-[#303030] rounded-[35px] px-4 sm:px-0">
                <div className="flex flex-col justify-center items-center ">
                  <p className="text-white text-[25px] hidden sm:block">Твой статус</p>
                  <p className="text-white sm:text-[57px] text-[28px] sm:text-center">Платина</p>
                </div>

                <img
                  src="/icon/note-2.svg"
                  alt="note icon"
                  className="h-6 sm:h-12 mt-7 ml-auto sm:ml-0 block sm:hidden"
                />
              </div>

              <div className="w-full">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-[#FFFFFF] text-[20px] sm:text-[25px] ">Твои рефералы</p>
                    <p className="text-[#FFFFFFB2] text-[13px] sm:text-[15px]">
                      Здесь показаны ваши приглашенные друзья
                    </p>
                  </div>
                  <img
                    src="/icon/arrow-treck.svg"
                    alt=""
                    className=" pb-6 pr-2 hidden sm:block cursor-pointer"
                    onClick={() => setReferalls(true)}
                  />
                </div>

                <div className="mt-2 flex flex-col gap-4">
                  <Referals />
                  <Referals />
                  <Referals />
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-[30px] flex-1">
            <div
              className="h-[224px] border rounded-[55px] backdrop-blur-[112.2px]"
              style={{ borderColor: '#383838', backgroundColor: 'rgba(255,255,255,0.05)' }}
            ></div>

            <a
              href=""
              className="w-full  h-[45px] sm:h-[70px] text-[12px] sm:text-[15px] bg-white rounded-[55px] flex gap-[18px] items-center justify-center font-light transition-all duration-300"
            >
              Заказать обмен <img src="/icon/arrow-Icon.svg" alt="" />
            </a>
          </div>
        </div>
      </div>
      <TradeModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />\
      <ReferalsMModal isOpen={referals} onClose={() => setReferalls(false)} />
    </>
  );
}
