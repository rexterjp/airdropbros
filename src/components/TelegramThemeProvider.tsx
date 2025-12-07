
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
  useEffect(() => {
    // The Telegram Web App object is attached to the window.
    const tg = window.Telegram?.WebApp;

    if (tg) {
      // Force light mode by ensuring 'dark' class is not present.
      document.documentElement.classList.remove('dark');

      // We still call ready() to let Telegram know the app is loaded.
      tg.ready();
    }
  }, []);

  // We only render the children, the provider itself doesn't have a UI.
  // It just runs the effect to sync the theme.
  return <>{children}</>;
}
