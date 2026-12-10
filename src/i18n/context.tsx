"use client";

import { createContext, useContext } from "react";
import type { Dict, Lang } from "./types";

const I18n = createContext<{ dict: Dict; lang: Lang } | null>(null);

export function I18nProvider({
  dict,
  lang,
  children,
}: {
  dict: Dict;
  lang: Lang;
  children: React.ReactNode;
}) {
  return <I18n.Provider value={{ dict, lang }}>{children}</I18n.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18n);
  if (!ctx) throw new Error("useI18n precisa estar dentro de <I18nProvider>");
  return ctx;
}

// Placeholder nomeado em vez de concatenar pedaços: a ordem das palavras muda por idioma.
export function fill(template: string, values: Record<string, string>) {
  return template.replace(/\{(\w+)\}/g, (_, k: string) => values[k] ?? "");
}
