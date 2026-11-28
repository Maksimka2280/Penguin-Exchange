'use client';

import { useLanguage } from '@/shared/i18n/LanguageProvider';

function ValuePill({ children, mobile = false }: { children: string; mobile?: boolean }) {
  return (
    <div
      className={`${mobile ? 'inline-flex shrink-0' : ''} w-full sm:w-auto h-[57px] bg-white/10 backdrop-blur-[121px] font-light text-[16px] text-white border border-[#383838] rounded-[48px] flex items-center justify-center px-6 hover:bg-white hover:text-black transition-colors duration-300`}
      style={mobile ? { minWidth: '250px' } : undefined}
    >
      {children}
    </div>
  );
}

export function CompanyValues() {
  const values = ['valueSecurity', 'valueSpeed', 'valueBenefit', 'valueHonesty'] as const;
  const { t } = useLanguage();

  return (
    <div className="flex items-center justify-center flex-wrap gap-8 w-full">
      <h2 className="text-[30px] sm:text-[57px] text-white mr-[80px] flex-shrink-0 ml-[80px] z-50">
        {t('companyTitle')}
      </h2>
      <p className="text-[20px] text-[#4b4b4b] font-light mr-[40px] flex-shrink-0 hidden sm:block">
        {t('weAreAbout')}
      </p>
      <div className="overflow-hidden min-w-[280px] px-[20px] sm:px-0">
        <div
          className="flex gap-[10px] whitespace-nowrap marquee-animation sm:hidden"
          style={{
            animationDuration: '20s',
            animationTimingFunction: 'linear',
            animationIterationCount: 'infinite',
            animationFillMode: 'forwards',
          }}
        >
          {[...values, ...values].map((value, index) => (
            <ValuePill key={`${value}-${index}`} mobile>
              {t(value)}
            </ValuePill>
          ))}
        </div>
        <div className="hidden sm:flex sm:flex-wrap sm:justify-center gap-[10px]">
          {values.map(value => (
            <ValuePill key={value}>{t(value)}</ValuePill>
          ))}
        </div>
      </div>
    </div>
  );
}
