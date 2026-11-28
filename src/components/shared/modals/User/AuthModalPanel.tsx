'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { AuthModalHeader } from './AuthModalHeader';
import { type AuthLanguage, authTranslations } from './authTranslations';
import { useLanguage } from '@/shared/i18n/LanguageProvider';

let activePanels = 0;
let originalBodyOverflow = '';

type Props = {
  title: Record<AuthLanguage, string>;
  description: Record<AuthLanguage, string>;
  labelledBy: string;
  onClose: () => void;
  children: (language: AuthLanguage) => ReactNode;
};

export function AuthModalPanel({
  title,
  description,
  labelledBy,
  onClose,
  children,
}: Props) {
  const shouldReduceMotion = useReducedMotion();
  const transitionDuration = shouldReduceMotion ? 0 : 0.22;
  const { language } = useLanguage();
  const copy = authTranslations[language];

  useEffect(() => {
    if (activePanels === 0) {
      originalBodyOverflow = document.body.style.overflow;
    }

    activePanels += 1;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      activePanels = Math.max(0, activePanels - 1);
      if (activePanels === 0) {
        document.body.style.overflow = originalBodyOverflow;
      }
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-2 sm:p-5 lg:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: transitionDuration }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        lang={language}
        className="grid w-full max-w-[1000px] max-h-[calc(100dvh-16px)] sm:max-h-[calc(100dvh-40px)] lg:max-h-[min(760px,calc(100dvh-64px))] grid-cols-1 lg:grid-cols-[0.88fr_1.12fr] overflow-y-auto lg:overflow-hidden overscroll-contain rounded-[22px] sm:rounded-[30px] border border-white/10 bg-[#151515] text-white shadow-2xl shadow-black/50"
        initial={{
          opacity: 0,
          y: shouldReduceMotion ? 0 : 16,
          scale: shouldReduceMotion ? 1 : 0.985,
        }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{
          opacity: 0,
          y: shouldReduceMotion ? 0 : 10,
          scale: shouldReduceMotion ? 1 : 0.99,
        }}
        transition={{ duration: transitionDuration, ease: 'easeOut' }}
        onClick={event => event.stopPropagation()}
      >
        <aside className="relative hidden flex-col justify-between overflow-hidden bg-[#101c19] p-10 lg:flex">
          <div
            className="pointer-events-none absolute -right-28 -top-24 h-80 w-80 rounded-full bg-[#26A17B]/20 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/5">
              <img src="/img/Vector-Photoroom1.svg" alt="" className="h-8 w-8" />
            </div>
            <div className="leading-none">
              <p className="text-[17px] font-bold">PENGUIN</p>
              <p className="mt-1 text-[12px] font-light text-white/65">Exchange</p>
            </div>
          </div>
          <div className="relative py-10">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-[#7bd5b6]">
              Penguin Exchange
            </p>
            <h2 className="max-w-[360px] text-[38px] font-medium leading-[1.12]">
              {copy.panelHeading}
            </h2>
            <p className="mt-5 max-w-[350px] text-sm font-light leading-6 text-white/65">
              {copy.panelDescription}
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/75">
                {copy.panelFeatureExchange}
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/75">
                {copy.panelFeatureHistory}
              </span>
            </div>
          </div>
          <p className="relative text-xs text-white/35">
            {copy.panelFooter}
          </p>
        </aside>

        <div className="flex min-w-0 flex-col px-4 py-4 sm:px-8 sm:py-6 lg:px-12 lg:py-8">
          <AuthModalHeader
            onClose={onClose}
            language={language}
          />
          <div className="mx-auto flex w-full max-w-[430px] flex-1 flex-col justify-center py-4 sm:py-6 lg:py-2">
            <p className="mb-2 text-center text-xs font-medium uppercase tracking-[0.18em] text-[#26A17B] lg:text-left">
              {copy.panelEyebrow}
            </p>
            <h1
              id={labelledBy}
              className="text-center text-[26px] font-medium sm:text-[32px] lg:text-left"
            >
              {title[language]}
            </h1>
            <p className="mt-2 text-center text-sm font-light leading-5 text-white/55 lg:text-left">
              {description[language]}
            </p>
            <div className="mt-6 sm:mt-8">{children(language)}</div>
          </div>
          <p className="pb-1 text-center text-[11px] text-white/35">
            {copy.terms}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
