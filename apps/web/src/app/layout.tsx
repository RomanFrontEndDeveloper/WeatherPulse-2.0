import './globals.css';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import { Header } from '../components/layout/header';
import { Footer } from '../components/layout/footer';

export const metadata: Metadata = {
  title: 'WeatherPulse 2.0',
  description: 'Weather Intelligence Platform',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="uk">
      <body>
        <Header />

        <main>{children}</main>

        <Footer />
      </body>
    </html>
  );
}
