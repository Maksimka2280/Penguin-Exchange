import type { Metadata } from 'next';
import { ReactNode } from 'react';
import { fonts } from '@shared/styles/font';
import { Header, Providers } from '@components';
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
    <html lang="en">
      <body className={fonts}>
        <div className="sticky px-[30px] pt-[30px] z-50">
          <Header />
        </div>

        <main className="bg-black">
          <Providers>{children}</Providers>
        </main>
      </body>
    </html>
  );
}
