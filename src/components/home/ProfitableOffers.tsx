'use client';

import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useMarketTrend } from '@/hooks/home/useMarketTrend';
import { useLanguage } from '@/shared/i18n/LanguageProvider';

type Offer = {
  name: string;
  price: string;
  change: number;
  chart: number[];
};

const fallbackOffers: Offer[] = [
  { name: 'USD / USDT', price: '0.9994', change: 2.54, chart: [18,34,48,61,42,30,52,66,44,58] },
  { name: 'EUR / USDT', price: '1.1582', change: -1.86, chart: [12,28,44,36,52,68,58,46,62,34] },
  { name: 'CHF / USDT', price: '1.1213', change: 1.21, chart: [26,38,29,48,62,50,38,54,68,57] },
];

function shuffle<T>(items: T[]) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }
  return shuffled;
}

function createChart() {
  return Array.from({ length: 10 }, (_, index) =>
    Math.min(82, 22 + index * 4 + Math.floor(Math.random() * 38)),
  );
}

export function ProfitableOffers() {
  const marketItems = useMarketTrend();
  const { t } = useLanguage();
  const [offers, setOffers] = useState<Offer[]>(fallbackOffers);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (marketItems.length === 0) return;

    const positiveOffers = marketItems.filter(item => item.change > -100);
    const sortedOffers = [...positiveOffers].sort((a, b) => b.change - a.change);
    const topOffers = sortedOffers.slice(0, Math.max(6, Math.ceil(sortedOffers.length * 0.35)));

    setOffers(
      shuffle(topOffers.length >= 3 ? topOffers : sortedOffers)
        .slice(0, 3)
        .map(item => ({
          name: item.name,
          price: item.price,
          change: item.change,
          chart: createChart(),
        })),
    );
  }, [marketItems]);

  return (
    <section
      className="relative mt-[80px] min-h-[410px] overflow-hidden rounded-[55px] px-4 py-6 sm:px-7 lg:px-[40px]"
      style={{
        backgroundImage:
          'linear-gradient(90deg, rgba(12, 15, 20, 0.98), rgba(12, 15, 20, 0.82)), url(\'/img/backroundImg.png\')',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
      aria-labelledby="profitable-offers-title"
    >
      <div className="pointer-events-none absolute inset-y-0 right-0 w-[55%] bg-[radial-gradient(circle_at_70%_50%,rgba(38,161,123,0.12),transparent_55%)]" />

      <div className="relative flex items-center justify-between gap-4">
        <h2
          id="profitable-offers-title"
          className="text-[30px] leading-tight text-white sm:text-[42px] lg:text-[57px]"
        >
          {t('profitableOffers')}
        </h2>
        <a
          href="#calc"
          className="hidden shrink-0 text-[20px] font-light text-white underline decoration-dashed underline-offset-8 sm:block"
        >
          {t('orderExchange')}
        </a>
      </div>

      <div className="relative mt-7 grid grid-cols-1 gap-4 md:grid-cols-3 lg:mt-[38px]">
        {offers.map((offer, index) => {
          const isPositive = offer.change >= 0;

          return (
            <motion.article
              key={`${offer.name}-${index}`}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.55,
                delay: shouldReduceMotion ? 0 : index * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : { y: -8, scale: 1.012, transition: { duration: 0.22 } }
              }
              className={`relative min-h-[245px] overflow-hidden rounded-[18px] border px-5 py-5 sm:min-h-[270px] ${
                index === 0
                  ? 'border-[#34d8ff]/75 bg-[linear-gradient(145deg,#20272c_0%,#17191c_100%)]'
                  : 'border-white/[0.13] bg-[linear-gradient(145deg,#202022_0%,#161618_100%)]'
              }`}
            >
              <div className="flex items-start gap-3">
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.6, rotate: -12 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : 0.18 + index * 0.12 }}
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#42c5aa]/30 bg-[#26A17B] text-[17px] font-bold text-white"
                >
                  {offer.name.slice(0, 1)}
                </motion.div>
                <div className="min-w-0">
                  <p className="text-[15px] text-white/70 sm:text-[18px]">{offer.name}</p>
                  <p className="mt-1 text-[28px] leading-none text-white sm:text-[34px]">
                    {offer.price}
                  </p>
                </div>
                <motion.span
                  animate={
                    shouldReduceMotion
                      ? undefined
                      : { opacity: [0.65, 1, 0.65] }
                  }
                  transition={{
                    duration: 2.4,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: 'easeInOut',
                  }}
                  className={`ml-auto text-[18px] ${
                    isPositive ? 'text-[#26A17B]' : 'text-[#D02001]'
                  }`}
                >
                  {isPositive ? '+' : '-'}
                  {Math.abs(offer.change).toFixed(2)}
                </motion.span>
              </div>

              <div className="mt-7 flex h-[150px] items-end gap-[6%] border-b border-l border-white/10 px-2 pb-7">
                {offer.chart.map((height, barIndex) => (
                  <div
                    key={`${height}-${barIndex}`}
                    className="relative h-full w-[7%]"
                    aria-hidden="true"
                  >
                    <motion.span
                      initial={shouldReduceMotion ? false : { height: 0 }}
                      animate={{ height: `${height}%` }}
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.7,
                        delay: shouldReduceMotion ? 0 : 0.32 + barIndex * 0.045 + index * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`absolute bottom-0 w-[38%] rounded-[1px] ${
                        barIndex % 3 === 0 ? 'bg-[#35c5a3]' : 'bg-[#3d8c81]'
                      }`}
                      style={{ left: '0' }}
                    />
                    <motion.span
                      initial={shouldReduceMotion ? false : { height: 0 }}
                      animate={{ height: `${Math.max(20, 82 - height)}%` }}
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.7,
                        delay: shouldReduceMotion ? 0 : 0.38 + barIndex * 0.045 + index * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`absolute bottom-[18%] w-[38%] rounded-[1px] ${
                        barIndex % 3 === 0 ? 'bg-[#D02001]' : 'bg-[#26A17B]'
                      }`}
                      style={{ right: '0' }}
                    />
                    {barIndex % 3 === 1 && (
                      <span
                        className="absolute left-1/2 w-px -translate-x-1/2 bg-white/30"
                        style={{ height: '78%', bottom: '8%' }}
                      />
                    )}
                  </div>
                ))}
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
