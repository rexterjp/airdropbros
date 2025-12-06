
'use client';

import { useEffect, useState } from 'react';

// This is a simplified type definition for the Telegram WebApp object.
type TelegramWebApp = {
  colorScheme: 'light' | 'dark';
  themeParams: {
    bg_color: string;
    text_color: string;
    hint_color: string;
    link_color: string;
    button_color: string;
    button_text_color: string;
    secondary_bg_color: string;
  };
  onEvent: (eventType: 'themeChanged', eventHandler: () => void) => void;
  offEvent: (eventType: 'themeChanged', eventHandler: () => void) => void;
  ready: () => void;
};

declare global {
  interface Window {
    Telegram: {
      WebApp: TelegramWebApp;
    };
  }
}

export function TelegramThemeProvider({ children }: { children: React.ReactNode }) {
  const [isTelegram, setIsTelegram] = useState(false);

  useEffect(() => {
    // The Telegram Web App object is attached to the window.
    const tg = window.Telegram?.WebApp;

    if (tg) {
      setIsTelegram(true);
      
      const applyTheme = () => {
        const colorScheme = tg.colorScheme;
        document.documentElement.classList.toggle('dark', colorScheme === 'dark');
      };

      // Apply theme immediately
      tg.ready();
      applyTheme();

      // Listen for theme changes
      tg.onEvent('themeChanged', applyTheme);

      // Clean up the event listener when the component unmounts
      return () => {
        tg.offEvent('themeChanged', applyTheme);
      };
    }
  }, []);

  // We only render the children, the provider itself doesn't have a UI.
  // It just runs the effect to sync the theme.
  return <>{children}</>;
}
