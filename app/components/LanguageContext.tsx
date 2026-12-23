'use client';

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import { DEFAULT_LANGUAGE, getLanguageInfo, LANGUAGES, type SupportedLanguage } from '@/lib/i18n/config';
import translations from '@/lib/i18n/translations';

interface LanguageContextValue {
  language: SupportedLanguage;
  selectionId: number;
  setLanguage: (lang: SupportedLanguage) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  language: DEFAULT_LANGUAGE,
  selectionId: 0,
  setLanguage: () => {},
  t: (key) => key,
});

const STORAGE_KEY = 'ptp-language';

function readLanguage() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return LANGUAGES.find(({ code }) => code === stored)?.code ?? DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener('storage', onChange);
  return () => window.removeEventListener('storage', onChange);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const savedLanguage = useSyncExternalStore(subscribe, readLanguage, () => DEFAULT_LANGUAGE);
  const [selection, setSelection] = useState<{ language?: SupportedLanguage; id: number }>({ id: 0 });
  const language = selection.language ?? savedLanguage;

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = getLanguageInfo(language).dir;
  }, [language]);

  const setLanguage = useCallback((lang: SupportedLanguage) => {
    setSelection((previous) => ({ language: lang, id: previous.id + 1 }));
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // The in-memory selection still works when the browser blocks storage.
    }
  }, []);

  const t = useCallback(
    (key: string) => translations[language][key] ?? translations.en[key] ?? key,
    [language]
  );

  return (
    <LanguageContext.Provider value={{ language, selectionId: selection.id, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
