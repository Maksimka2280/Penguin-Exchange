import { currencies } from './constants';

function CurrencyTrack() {
  return (
    <div className="flex whitespace-nowrap animate-marquee">
      {[...currencies, ...currencies, ...currencies, ...currencies].map((currency, index) => (
        <div key={`${currency}-${index}`} className="flex items-center text-[15px] !font-light mx-2">
          <span className="text-[#7e7e7e]">{currency}</span>
          <span className="mx-5 text-[#7e7e7e] text-[20px]">·</span>
        </div>
      ))}
    </div>
  );
}

export function CurrencyMarquee() {
  return (
    <div className="relative overflow-hidden w-full h-[45px] sm:h-[57px] bg-white/10 backdrop-blur-[121px] border border-[#383838] rounded-[48px] flex items-center">
      <CurrencyTrack />
      <CurrencyTrack />
    </div>
  );
}
