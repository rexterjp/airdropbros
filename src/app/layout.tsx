
import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Footer } from '@/components/Footer';
import { TelegramThemeProvider } from '@/components/TelegramThemeProvider';

export const metadata: Metadata = {
  title: 'Airdrop Bros ID',
  description: 'A Text-Only Crypto Airdrop Catalog',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Oswald:wght@700&family=Space+Grotesk:wght@500;700&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet" />
        <script src="https://telegram.org/js/telegram-web-app.js" async></script>
      </head>
      <body className="font-body antialiased">
        <TelegramThemeProvider>
          {children}
          <Footer />
          <Toaster />
        </TelegramThemeProvider>
      </body>
    </html>
  );
}
