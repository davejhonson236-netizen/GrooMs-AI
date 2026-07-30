"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import ru from "./ru.json";
import en from "./en.json";

type Lang = "ru" | "en";
type Dict = typeof ru;

const dicts: Record<Lang, Dict> = { ru, en };

interface I18nCtx {
  lang: Lang;
  t: Dict;
  setLang: (l: Lang) => void;
}

const Ctx = createContext<I18nCtx>({
  lang: "ru",
  t: ru,
  setLang: () => {},
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("ru");

  useEffect(() => {
    const saved = localStorage.getItem("lang") as Lang | null;
    if (saved === "ru" || saved === "en") setLangState(saved);
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("lang", l);
  };

  return (
    <Ctx.Provider value={{ lang, t: dicts[lang], setLang }}>
      {children}
    </Ctx.Provider>
  );
}

export const useI18n = () => useContext(Ctx);