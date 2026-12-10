import type { Metadata } from "next";
import { en } from "./en";
import { ptBR } from "./pt-br";
import type { Lang } from "./types";

// Cada idioma aponta para o outro, para buscadores servirem a versão certa.
export function metadataFor(lang: Lang): Metadata {
  const dict = lang === "en" ? en : ptBR;
  return {
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: {
      canonical: lang === "en" ? "/" : "/pt-br",
      languages: { en: "/", "pt-BR": "/pt-br" },
    },
  };
}
