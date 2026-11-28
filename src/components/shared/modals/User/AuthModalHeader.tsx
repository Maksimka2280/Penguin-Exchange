'use client';

import { X } from 'lucide-react';
import type { AuthLanguage } from './authTranslations';

type Props = {
  onClose: () => void;
  language: AuthLanguage;
};

export function AuthModalHeader({ onClose, language }: Props) {
  return (
    <div className="relative flex w-full items-center justify-end gap-2">
      <div className="absolute left-0 flex items-center gap-2 lg:hidden">
        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04]">
          <img src="/img/Vector-Photoroom1.svg" alt="" className="h-7 w-7" />
        </div>
        <div className="leading-none">
          <p className="text-xs font-bold">PENGUIN</p>
          <p className="mt-1 text-[10px] font-light text-white/55">Exchange</p>
        </div>
      </div>
      <button
        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-white transition-colors duration-200 hover:bg-white/[0.12] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        onClick={onClose}
        aria-label={language === 'ru' ? 'Закрыть окно' : 'Close window'}
      >
        <X size={20} />
      </button>
    </div>
  );
}
