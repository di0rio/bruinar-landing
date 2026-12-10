# Bruinar

Landing page do [Bruinar](https://github.com/apps/bruinar), o revisor de pull request que roda o Claude Code no seu GitHub Actions e só aponta o que consegue provar.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router) com TypeScript
- [Tailwind CSS](https://tailwindcss.com) 4
- [Motion](https://motion.dev) para as animações (respeita `prefers-reduced-motion`)
- [Biome](https://biomejs.dev) para lint e formatação
- [Bun](https://bun.sh) como gerenciador de pacotes

## Rodar

```bash
bun install
bun run dev
```

Abra http://localhost:3000.

## Scripts

| Script | O que faz |
| --- | --- |
| `bun run dev` | Servidor de desenvolvimento |
| `bun run build` | Build de produção |
| `bun run start` | Serve o build |
| `bun run lint` | `biome check` |
| `bun run format` | `biome format --write` |

## Idiomas

Inglês é o padrão, em `/`. Português fica em `/pt-br`. Cada idioma tem seu root layout (`src/app/(en)` e `src/app/(pt)`), para o `<html lang>` sair certo.

## Onde está cada coisa

- `src/i18n/en.ts` e `src/i18n/pt-br.ts`: todos os textos, com o tipo em `src/i18n/types.ts`. Um texto novo entra nos dois.
- `src/content.ts`: o que não muda com o idioma (links e o diff de exemplo).
- `src/components/`: uma seção por componente.

O PR, o código e os tempos mostrados no exemplo de revisão são fictícios.
