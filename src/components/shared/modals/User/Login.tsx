'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { createPortal } from 'react-dom';
import { AuthModalPanel } from './AuthModalPanel';
import { LoginForm } from './LoginForm';
import { RegisterModal } from './Register';
import { useLanguage } from '@/shared/i18n/LanguageProvider';

export const Login = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [portalRoot, setPortalRoot] = useState<HTMLElement | null>(null);
  const { t } = useLanguage();
  const closeModal = () => setIsOpen(false);
  const switchToRegister = () => {
    setIsOpen(false);
    setShowRegister(true);
  };
  const switchToLogin = () => {
    setShowRegister(false);
    setIsOpen(true);
  };

  useEffect(() => {
    setPortalRoot(document.body);
  }, []);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="w-[100px] h-[47px] sm:w-[190px] rounded-[48px] bg-white text-black flex justify-center items-center gap-[12px] text-[15px]"
      >
        <img src="/img/Icon.svg" alt="" className="w-[15px] h-[15px]" />
        <span className="block sm:hidden">{t('login')}</span>
        <span className="hidden sm:block">{t('personalAccount')}</span>
      </button>
      {portalRoot &&
        createPortal(
          <>
            <AnimatePresence>
              {isOpen && (
                <AuthModalPanel
                  title={{ ru: 'Рады видеть вас', en: 'Welcome back' }}
                  description={{
                    ru: 'Войдите, чтобы продолжить работу с личным кабинетом.',
                    en: 'Sign in to continue to your account.',
                  }}
                  labelledBy="login-title"
                  onClose={closeModal}
                >
                  {language => (
                    <LoginForm
                      language={language}
                      onRegister={switchToRegister}
                      onLoginSuccess={closeModal}
                    />
                  )}
                </AuthModalPanel>
              )}
            </AnimatePresence>
            <AnimatePresence>
              {showRegister && (
                <RegisterModal
                  onClose={() => setShowRegister(false)}
                  onLogin={switchToLogin}
                />
              )}
            </AnimatePresence>
          </>,
          portalRoot,
        )}
    </>
  );
};
