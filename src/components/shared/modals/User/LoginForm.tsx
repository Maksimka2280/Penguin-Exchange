'use client';

import { type FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { PhoneField } from './PhoneField';
import { PasswordField } from './PasswordField';
import { type AuthLanguage, authTranslations } from './authTranslations';

export function LoginForm({
  language,
  onRegister,
  onLoginSuccess,
}: {
  language: AuthLanguage;
  onRegister: () => void;
  onLoginSuccess: () => void;
}) {
  const copy = authTranslations[language];
  const router = useRouter();
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!login.trim() || !password.trim()) {
      setError(language === 'ru' ? 'Заполните логин и пароль' : 'Enter both login and password');
      return;
    }

    setError('');
    onLoginSuccess();
    router.push('/profile');
  };

  return (
    <div className="max-w-[585px] w-full">
      <form onSubmit={handleSubmit} noValidate={false}>
        <div className="flex flex-col gap-[15px]">
          <PhoneField
            required
            language={language}
            name="login"
            value={login}
            onChange={setLogin}
          />
          <PasswordField
            placeholder={copy.passwordPlaceholder}
            required
            language={language}
            name="password"
            value={password}
            onChange={setPassword}
          />
        </div>
        {error && (
          <p role="alert" className="mt-3 text-center text-xs text-red-300">
            {error}
          </p>
        )}
        <div className="mt-3 flex justify-end">
          <button
            type="button"
            className="text-xs text-white/60 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {copy.forgotPassword}
          </button>
        </div>
        <div className="mt-5 flex flex-col gap-3 text-sm">
          <button
            type="submit"
            className="h-[52px] sm:h-[57px] w-full rounded-[55px] bg-white font-medium text-black transition-all duration-200 hover:bg-white/90 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {copy.signIn}
          </button>
          <button
            type="button"
            className="h-[52px] sm:h-[57px] w-full rounded-[55px] border border-white/15 bg-white/[0.04] font-light transition-all duration-200 hover:bg-white/[0.1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            onClick={onRegister}
          >
            {copy.signUp}
          </button>
        </div>
      </form>
      <p className="mt-5 text-center text-xs text-white/35">
        {copy.noAccount} {copy.noAccountHint}
      </p>
    </div>
  );
}
