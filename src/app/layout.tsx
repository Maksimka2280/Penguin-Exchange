import type { Metadata } from 'next';
import { ReactNode } from 'react';
import { fonts } from '@shared/styles/font';
import { Header, Providers } from '@components';
import { LanguageProvider } from '@/shared/i18n/LanguageProvider';
import '@shared/styles/globals.scss';

export const metadata: Metadata = {
  title: 'Penguin Dev - Home', // TODO: replace with your own title
  description: 'Penguin Dev - description', // TODO: replace with your own description
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={fonts}>
        <LanguageProvider>
          <main className="bg-black">
            <div className="sticky top-0  px-[10px] sm:px-[30px] pt-[30px] z-[60]">
              <Header />
            </div>
            <Providers>{children}</Providers>
          </main>
        </LanguageProvider>
      </body>
    </html>
  );
}
