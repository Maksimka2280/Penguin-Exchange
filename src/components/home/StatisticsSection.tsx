import { CurrencyMarquee } from './CurrencyMarquee';
import { SectionNavigation } from './SectionNavigation';
import { StatisticCards } from './StatisticCards';

export function StatisticsSection() {
  return (
    <section className="sm:px-[50px] px-[20px] mt-[110px]">
      <CurrencyMarquee />
      <StatisticCards />
      <SectionNavigation />
    </section>
  );
}
