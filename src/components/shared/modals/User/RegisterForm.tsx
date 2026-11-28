'use client';

import { type FormEvent, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EmailField } from './EmailField';
import { PasswordField } from './PasswordField';
import { PhoneField } from './PhoneField';
import { type AuthLanguage, authTranslations } from './authTranslations';

export function RegisterForm({
  language,
  onLogin,
}: {
  language: AuthLanguage;
  onLogin?: () => void;
}) {
  const shouldReduceMotion = useReducedMotion();
  const copy = authTranslations[language];
  const fieldVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 8 },
    visible: { opacity: 1, y: 0 },
  };

  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!phone.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
      setError(language === 'ru' ? 'Заполните всі поля' : 'Complete all fields');
      return;
    }
    if (password !== confirmPassword) {
      setError(language === 'ru' ? 'Паролі не співпадають' : 'Passwords do not match');
      return;
    }
    setError('');
    onLogin?.();
  };

  return (
    <div className="max-w-[585px] w-full">
      <motion.form
        onSubmit={handleSubmit}
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: shouldReduceMotion ? 0 : 0.06 },
          },
        }}
        className="flex flex-col gap-3 sm:gap-[15px]"
      >
        <motion.div variants={fieldVariants}>
          <PhoneField
            required
            language={language}
            name="phone"
            value={phone}
            onChange={setPhone}
          />
        </motion.div>
        <motion.div variants={fieldVariants}>
          <EmailField
            required
            language={language}
            name="email"
            value={email}
            onChange={setEmail}
          />
        </motion.div>
        <motion.div variants={fieldVariants}>
          <PasswordField
            placeholder={copy.passwordPlaceholder}
            required
            autoComplete="new-password"
            language={language}
            name="password"
            value={password}
            onChange={setPassword}
          />
        </motion.div>
        <motion.div variants={fieldVariants}>
          <PasswordField
            placeholder={copy.confirmPasswordPlaceholder}
            required
            autoComplete="new-password"
            language={language}
            name="confirmPassword"
            value={confirmPassword}
            onChange={setConfirmPassword}
          />
        </motion.div>
        {error && (
          <p role="alert" className="text-center text-xs text-red-300">
            {error}
          </p>
        )}
        <div className="mt-2 sm:mt-3 flex flex-col gap-3 text-[12px]">
          <button
            type="submit"
            className="bg-[#0164EB] text-white w-full h-[52px] sm:h-[57px] rounded-[55px] font-light transition-all duration-200 hover:bg-[#1775ff] hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {copy.signUp}
          </button>
        </div>
      </motion.form>
      {onLogin && (
        <p className="mt-5 text-center text-sm text-white/55">
          {copy.registerPrompt}{' '}
          <button
            type="button"
            onClick={onLogin}
            className="font-medium text-white transition-colors hover:text-[#7bd5b6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {copy.signInAction}
          </button>
        </p>
      )}
    </div>
  );
}
