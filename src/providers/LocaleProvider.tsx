'use client';

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from 'react';
import { I18N_DICTIONARY, type Locale } from '@/config/i18n';

interface LocaleContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
  t: (typeof I18N_DICTIONARY)[Locale];
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

const STORAGE_KEY = 'ghost_portfolio_locale';

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('pt');

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved === 'pt' || saved === 'en') {
          setLocaleState(saved);
          document.documentElement.lang = saved === 'pt' ? 'pt-BR' : 'en';
        }
      } catch {
        // Ignore storage restriction in private browsing
      }
    });
    return () => window.cancelAnimationFrame(frameId);
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      document.documentElement.lang = next === 'pt' ? 'pt-BR' : 'en';
    } catch {
      // Ignore storage error
    }
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => {
      const next: Locale = prev === 'pt' ? 'en' : 'pt';
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
        document.documentElement.lang = next === 'pt' ? 'pt-BR' : 'en';
      } catch {
        // Ignore storage error
      }
      return next;
    });
  }, []);

  const value: LocaleContextValue = {
    locale,
    setLocale,
    toggleLocale,
    t: I18N_DICTIONARY[locale],
  };

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    return {
      locale: 'pt',
      setLocale: () => undefined,
      toggleLocale: () => undefined,
      t: I18N_DICTIONARY.pt,
    };
  }
  return ctx;
}
