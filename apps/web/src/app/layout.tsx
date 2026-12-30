import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'WeatherPulse 2.0',
  description: 'Weather Intelligence Platform',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk">
      <body>{children}</body>
    </html>
  );
}
