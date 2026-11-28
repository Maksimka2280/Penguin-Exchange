'use client';
import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Language } from '../modals/Language';
import Modal_menu from '../modals/header-menu/header-menu';
import { Login } from '../modals/User/Login';
import { RegisterModal } from '../modals/User/Register';
import { AuthModalPanel } from '../modals/User/AuthModalPanel';
import { LoginForm } from '../modals/User/LoginForm';
import Link from 'next/link';
import { useLanguage } from '@/shared/i18n/LanguageProvider';

export const Header = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const { t } = useLanguage();

  const openRegisterFromMenu = () => {
    setShowMenu(false); // закрыть меню
    setShowRegister(true); // открыть регистрацию
  };
  const openLoginFromMenu = () => {
    setShowMenu(false);
    setShowLogin(true);
  };

  return (
    <>
      <header
        className="w-full py-4 text-white border rounded-[55px]  backdrop-blur-[112.2px] "
        style={{ borderColor: '#383838', backgroundColor: 'rgba(255,255,255,0.05)' }}
      >
        <div className="  w-full mx-auto px-[15px] flex items-center justify-between">
          <Link href={'/'} className="flex items-center gap-[20px]">
            <div className="w-[47px] h-[47px] rounded-[55px] border border-[#383838] !bg-white bg-opacity-0 backdrop-blur-[112.2px] flex items-center justify-center">
              <button>
                <img src="/img/Vector-Photoroom1.svg" alt="Logo" />
              </button>
            </div>
            <div className="leading-none title-peng">
              <p className="text-[20px] font-bold m-0 p-0">PENGUIN</p>
              <p className="text-[13px] font-[300] m-0 p-0">Exchange</p>
            </div>
          </Link>

          <nav className="main-header__navigation">
            <ul className="flex gap-[53px] text-[15px] font-[300]">
              <li className="cursor-pointer">
                <Link href="/#our-team" className="hover:underline">
                  {t('navAbout')}
                </Link>
              </li>
              <li className="cursor-pointer">
                <Link href="/#calc" className="hover:underline">
                  {t('navCalculator')}
                </Link>
              </li>
              <li className="cursor-pointer">
                <Link href="/#feedback" className="hover:underline">
                  {t('navReviews')}
                </Link>
              </li>
              <li className="cursor-pointer hover:underline">{t('navDashboard')}</li>
            </ul>
          </nav>

          <div className="flex gap-[10px] w-full lg:w-[200px] justify-between lg:justify-end">
            <div className="order-1">
              <Language />
            </div>
            <div className="order-2 flex gap-[10px] mr-[10px]">
              <Login />
              <button
                type="button"
                onClick={() => setShowMenu(true)}
                aria-label={showMenu ? t('close') : t('navDashboard')}
                aria-expanded={showMenu}
              >
                <img
                  src="/icon/burger-menu.svg"
                  alt=""
                  className="h-[20px]  ml-[10px] block lg:hidden"
                />
              </button>
            </div>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {showMenu && (
          <Modal_menu
            onClose={() => setShowMenu(false)}
            onOpenRegister={openRegisterFromMenu}
            onOpenLogin={openLoginFromMenu}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showRegister && <RegisterModal onClose={() => setShowRegister(false)} />}
      </AnimatePresence>
      <AnimatePresence>
        {showLogin && (
          <AuthModalPanel
            title={{ ru: 'Рады видеть вас', en: 'Welcome back' }}
            description={{
              ru: 'Войдите, чтобы продолжить работу с личным кабинетом.',
              en: 'Sign in to continue to your account.',
            }}
            labelledBy="mobile-login-title"
            onClose={() => setShowLogin(false)}
          >
            {language => (
              <LoginForm
                language={language}
                onRegister={() => {
                  setShowLogin(false);
                  setShowRegister(true);
                }}
                onLoginSuccess={() => setShowLogin(false)}
              />
            )}
          </AuthModalPanel>
        )}
      </AnimatePresence>
    </>
  );
};
