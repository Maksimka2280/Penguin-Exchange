'use client';
import { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '@/shared/i18n/LanguageProvider';

type Props = {
  onClose: () => void;
  onOpenRegister: () => void;
  onOpenLogin: () => void;
};

const ModalMenu = ({ onClose, onOpenRegister, onOpenLogin }: Props) => {
  const { t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);
  const handleNavClick = () => {
    onClose();
  };
  const navigationItems = [
    { label: t('navAbout'), href: '/#our-team' },
    { label: t('navDashboard'), href: '#' },
    { label: t('navCalculator'), href: '/#calc' },
    { label: t('navReviews'), href: '/#feedback' },
  ];
  return (
    <motion.div
      className="fixed inset-0 z-[55] bg-black/45 px-3 pt-[112px] sm:px-5 lg:hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.16 }}
      onClick={onClose}
    >
      <motion.div
        role="menu"
        className="ml-auto max-h-[calc(100dvh-128px)] w-full max-w-[420px] overflow-y-auto rounded-[24px] border border-white/10 bg-[#1A1A1A]/95 px-4 py-5 text-white shadow-2xl shadow-black/50 backdrop-blur-xl"
        initial={shouldReduceMotion ? false : { opacity: 0, y: -12, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8, scale: 0.97 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.22, ease: 'easeOut' }}
        onClick={event => event.stopPropagation()}
      >
        {/* Шапка */}
        <div className="flex items-center gap-[10px] pb-[20px]">
          <div className="flex items-center gap-[10px]">
            <button className="w-[47px] h-[47px] rounded-[55px] border border-[#383838] !bg-white flex justify-center items-center">
              <img src="/img/Vector-Photoroom1.svg" alt="Logo" />
            </button>
          </div>
          <button
            onClick={onClose}
            className="ml-auto w-[50px] h-[50px] bg-[#333333] rounded-[55px] flex items-center justify-center"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="flex flex-col gap-3 text-[12px]" aria-label="Mobile navigation">
          {navigationItems.map(item => (
            <a
              key={item.label}
              href={item.href}
              className="w-full h-[35px] flex items-center justify-between rounded-[35px] border border-[#383838] backdrop-blur-[121px] bg-white/10 px-4 py-3"
              onClick={handleNavClick}
            >
              <span>{item.label}</span>
              <ArrowRight size={14.5} />
            </a>
          ))}
        </nav>
        <div className="flex justify-start gap-4 mt-6">
          <div className="flex gap-[10px] h-[43px]">
            <img src="/icon/vk.svg" alt="VK" />
            <img src="/icon/telegram.svg" alt="Telegram" />
            <img src="/icon/whatsup.svg" alt="WhatsApp" />
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 text-[12px]">
          <button
            type="button"
            className="bg-white w-full h-[57px] text-black rounded-[55px]"
            onClick={onOpenLogin}
          >
            {t('signIn')}
          </button>
          <button
            className="bg-[#0164EB] w-full h-[57px] rounded-[55px] font-light"
            onClick={() => {
              onClose();
              onOpenRegister();
            }}
          >
            {t('signUp')}
          </button>
        </div>
        </motion.div>
      </motion.div>
  );
};

export default ModalMenu;
