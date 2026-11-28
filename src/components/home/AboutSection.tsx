import { CompanyCards } from './CompanyCards';
import { CompanyValues } from './CompanyValues';
import { SectionNavigation } from './SectionNavigation';

export function AboutSection() {
  return (
    <section
      className="sm:mt-[110px] mt-[-10px] px-4 sm:px-6 max-w-[2240px] mx-auto w-full"
      id="our-team"
    >
      <CompanyValues />
      <CompanyCards />
      <SectionNavigation />
    </section>
  );
}
