'use client';

import { Footer } from '@/components/shared/Footer/Footer';
import { AboutSection } from './AboutSection';
import { ExchangeSection } from './ExchangeSection';
import { FeedbackSection } from './FeedbackSection';
import { HeroSection } from './HeroSection';
import { StatisticsSection } from './StatisticsSection';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <StatisticsSection />
      <ExchangeSection />
      <FeedbackSection />
      <Footer />
    </>
  );
}
