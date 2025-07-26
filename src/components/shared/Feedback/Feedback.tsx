'use client';

export const Feedback = () => {
  return (
    <>
      <div className="max-w-[445px] w-[260px] sm:w-full sm:h-[350px] h-[210px] rounded-[35px] sm:rounded-[55px] bg-white/10 backdrop-blur-[121px] border border-[#383838] px-[20px] lg:px-[30px] py-[20px] sm:py-[30px] ">
        <div className="flex gap-[20px]">
          <div>
            <img src="/img/image.png" alt="" className="h-12 sm:h-24" />
          </div>
          <div>
            <p className="text-white text-[20px] sm:text-[35px]">Марина</p>{' '}
            <p className="text-[#FFFFFFB2] font-light text-[11px] sm:text-[16px]">Женева</p>
          </div>
        </div>
        <p className="text-[#FFFFFFB2] sm:text-[20px] text-[11px] mt-5 sm:mt-[25px] !font-[200] leading-[1.3]">
          что такое безопасность, скорость и выгода в финансовых операциях. уже несколько лет мы
          помогаем частным клиентам и бизнесу обменивать валюту по честным курсам, с понятной
          комиссией и человеческим подходом.
        </p>
      </div>
    </>
  );
};
