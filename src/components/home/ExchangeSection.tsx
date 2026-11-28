import { ExchangeCalculator } from './ExchangeCalculator';
import { MarketTrend } from './MarketTrend';
import { ProfitableOffers } from './ProfitableOffers';

export function ExchangeSection() {
  return (
    <section className="flex justify-center items-center mt-[110px]" id="calc">
      <div className="px-[10px] xl:px-[40px] w-full">
        <ExchangeCalculator />
        <ProfitableOffers />
        <MarketTrend />
      </div>
    </section>
  );
}
