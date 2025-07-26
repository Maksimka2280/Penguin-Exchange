'use client';

export const Referals = () => {
  return (
    <div className="max-w-[465px] w-full sm:h-[60px] h-[60px] rounded-[35px] sm:rounded-[55px] bg-white/10 backdrop-blur-[121px] border border-[#383838] flex items-center pr-6 pl-2">
      <div className="flex items-center gap-4 w-full">
        <div className="flex items-center gap-4">
          <img src="/img/image.png" alt="Марина" className="h-12" />
          <p className="text-white sm:text-[25px] text-[15px]">Марина</p>
        </div>
        <p className="font-light text-[15px] text-white ml-auto mt-1">999,999,999.00</p>
      </div>
    </div>
  );
};
