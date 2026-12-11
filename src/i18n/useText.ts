import { createContext, useContext } from "react";
import { en } from "./en";
import { es } from "./es";
import { fr } from "./fr";
import { it } from "./it";

export const dictionaries = { en, es, fr, it };
export type Language = keyof typeof dictionaries;

export function isLanguage(value: unknown): value is Language {
  return typeof value === "string" && Object.hasOwn(dictionaries, value);
}

export const I18nContext = createContext<{
  language: Language;
  changeLanguage: (language: Language) => void;
} | null>(null);

export function useLanguage() {
  const value = useContext(I18nContext);
  if (!value) throw new Error("Missing I18nProvider");
  return value;
}

export function useText(): typeof en {
  return dictionaries[useLanguage().language];
}
