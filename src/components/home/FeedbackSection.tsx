'use client';

import { Feedback } from '@/components/shared/Feedback/Feedback';
import { useLanguage } from '@/shared/i18n/LanguageProvider';

export function FeedbackSection() {
  const { t } = useLanguage();
  return (
    <section className="sm:px-[40px] px-[10px] mt-[110px]" id="feedback">
      <div>
        <h2 className="text-white lg:text-[57px] text-[30px] text-center lg:text-left">{t('feedback')}</h2>
        <div
          className="flex gap-[20px] overflow-x-auto sm:overflow-visible sm:flex-wrap sm:justify-center mt-[40px] px-[20px] sm:px-0 scrollbar-hide"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          {Array.from({ length: 10 }, (_, index) => (
            <div key={index} className="shrink-0">
              <Feedback />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
