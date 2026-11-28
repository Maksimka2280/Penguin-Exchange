'use client';

import { AuthModalPanel } from './AuthModalPanel';
import { RegisterForm } from './RegisterForm';

type Props = {
  onClose: () => void;
  onLogin?: () => void;
};

export const RegisterModal = ({
  onClose,
  onLogin,
}: Props) => {
  return (
    <AuthModalPanel
      title={{ ru: 'Создайте аккаунт', en: 'Create an account' }}
      description={{
        ru: 'Заполните данные ниже, чтобы зарегистрироваться.',
        en: 'Enter your details below to create an account.',
      }}
      labelledBy="register-title"
      onClose={onClose}
    >
      {language => <RegisterForm language={language} onLogin={onLogin} />}
    </AuthModalPanel>
  );
};
