"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Lang = "tr" | "en";
const LangCtx = createContext<{ lang: Lang; toggle: () => void }>({ lang: "tr", toggle: () => {} });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("tr");
  useEffect(() => {
    const stored = localStorage.getItem("kd_lang") as Lang | null;
    if (stored === "en" || stored === "tr") setLang(stored);
  }, []);
  const toggle = () => {
    const next: Lang = lang === "tr" ? "en" : "tr";
    setLang(next);
    localStorage.setItem("kd_lang", next);
  };
  return <LangCtx.Provider value={{ lang, toggle }}>{children}</LangCtx.Provider>;
}

export function useLang() { return useContext(LangCtx); }
