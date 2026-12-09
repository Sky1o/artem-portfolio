import { createContext, useContext, useEffect, useState } from 'react';
import { translations } from './data/translations';

const storageKey = 'portfolio-language';
const LanguageContext = createContext();

function readLanguage() {
  try {
    return window.localStorage.getItem(storageKey) === 'en' ? 'en' : 'lt';
  } catch {
    return 'lt';
  }
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(readLanguage);
  const text = translations[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.querySelector('meta[name="description"]')?.setAttribute('content', text.metaDescription);
    try {
      window.localStorage.setItem(storageKey, language);
    } catch {
      // The switch still works for the current visit when storage is disabled.
    }
  }, [language, text.metaDescription]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, text }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
