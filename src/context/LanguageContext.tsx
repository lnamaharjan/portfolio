import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Language = 'en' | 'ne';

interface LanguageContextValue {
  lang: Language;
  setLang: (next: Language) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  setLang: () => {},
});

const STORAGE_KEY = 'bpp_preferred_lang';

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'ne' || saved === 'en') return saved;
    } catch {
      // Ignore storage access errors in restricted frames
    }
    return 'en';
  });

  const setLang = (next: Language) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang === 'ne' ? 'ne' : 'en';
    document.title =
      lang === 'ne'
        ? 'विष्णुप्रसाद पनेरु — शिक्षाविद् तथा शैक्षिक पोर्टफोलियो'
        : 'Bishnu Prasad Paneru — Education Leader & Academic Portfolio';
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
