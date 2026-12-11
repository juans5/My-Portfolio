import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { dictionaries, I18nContext, isLanguage, type Language } from "./useText";

const storageKey = "portfolio-language";

function savedLanguage(): Language {
  try {
    const saved = localStorage.getItem(storageKey);
    return isLanguage(saved) ? saved : "en";
  } catch {
    return "en";
  }
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState(savedLanguage);
  const previousScroll = useRef<number | null>(null);

  function changeLanguage(next: Language) {
    try {
      localStorage.setItem(storageKey, next);
    } catch {
      // Storage is blocked: the choice still applies until the page is closed.
    }
    if (next !== language) {
      previousScroll.current = window.scrollY;
      setLanguage(next);
    }
  }

  useLayoutEffect(() => {
    const { title, description } = dictionaries[language].meta;
    document.documentElement.lang = language;
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    if (previousScroll.current !== null) {
      window.scrollTo({ top: previousScroll.current, behavior: "instant" });
      previousScroll.current = null;
    }
  }, [language]);

  return <I18nContext.Provider value={{ language, changeLanguage }}>{children}</I18nContext.Provider>;
}
