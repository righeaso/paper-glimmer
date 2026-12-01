import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  DEFAULT_LANGUAGE,
  SUPPORTED_LANGUAGES,
  translations,
  type Language,
  type TranslationKey,
} from './translations';

const STORAGE_KEY = 'pg_lang';

function isSupportedLanguage(value: string | null): value is Language {
  return Boolean(
    value && (SUPPORTED_LANGUAGES as readonly string[]).includes(value),
  );
}

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') {
    return DEFAULT_LANGUAGE;
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isSupportedLanguage(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return DEFAULT_LANGUAGE;
}

export interface LanguageContextValue {
  lang: Language;
  language: Language;
  setLanguage: (next: Language) => void;
  toggleLanguage: () => void;
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({children}: {children: ReactNode}) {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language;
    }
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(STORAGE_KEY, language);
      } catch {
        // Ignore storage quota / privacy mode errors
      }
    }
  }, [language]);

  const setLanguage = useCallback((next: Language) => {
    if (isSupportedLanguage(next)) {
      setLanguageState(next);
    }
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => {
      const idx = SUPPORTED_LANGUAGES.indexOf(prev);
      const nextIdx = (idx + 1) % SUPPORTED_LANGUAGES.length;
      return SUPPORTED_LANGUAGES[nextIdx];
    });
  }, []);

  const t = useCallback(
    (key: TranslationKey, vars?: Record<string, string | number>): string => {
      const targetTable = translations[language];
      const fallbackTable = translations[DEFAULT_LANGUAGE];
      let text = targetTable?.[key] ?? fallbackTable[key] ?? key;

      if (vars) {
        for (const [varName, varValue] of Object.entries(vars)) {
          text = text.replaceAll(`{${varName}}`, String(varValue));
        }
      }
      return text;
    },
    [language],
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang: language,
      language,
      setLanguage,
      toggleLanguage,
      t,
    }),
    [language, setLanguage, toggleLanguage, t],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
