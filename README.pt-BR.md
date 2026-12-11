<div align="center">

<img src=".github/assets/bruinar.svg" alt="Bruinar" width="96">

# Bruinar

**O revisor de PR que só aponta o que consegue provar.**

Landing page · Next.js 16 · Tailwind 4 · inglês e português do Brasil · sem rastreamento

[App no GitHub](https://github.com/apps/bruinar) · [Um tour rápido](#um-tour-rápido) · [Rodar do código](#rodar-do-código) · [Onde fica cada coisa](#onde-fica-cada-coisa)

[English](README.md) · **Português (Brasil)**

<br>

<img src=".github/assets/bruinar-hero.png" alt="Landing page do Bruinar: título, botões de instalação e o começo da demo de revisão de pull request" width="100%">

</div>

<br>

A landing page do [Bruinar](https://github.com/apps/bruinar), feita com Next.js, Tailwind e Motion.

Projeto pessoal e de código aberto. Este repositório ainda não tem arquivo de licença, então por ora nenhuma licença é concedida. O Bruinar não é afiliado à Anthropic nem ao GitHub.

## O que é

O Bruinar é um GitHub App que revisa pull requests. Ele roda o Claude Code no seu próprio GitHub Actions, lê o código em volta da mudança e comenta no PR como um colega. Toda suspeita precisa sobreviver a um caso concreto (esta entrada, este resultado errado); as que não sobrevivem caem antes de chegar ao PR. Sem servidor, e roda no seu plano do Claude.

- [Instalar o App](https://github.com/apps/bruinar/installations/new)
- [O App no GitHub](https://github.com/apps/bruinar)
- [Este repositório](https://github.com/di0rio/bruinar-landing)

Os links ficam em `src/content.ts`.

O PR, o código e os tempos da demo de revisão são inventados. São exemplos, não saída real.

## Um tour rápido

<table>
<tr>
<td width="50%"><img src="docs/screenshots/demo.png" alt="Demo de revisão: o diff de um pull request com dois comentários do bruinar"></td>
<td width="50%"><img src="docs/screenshots/bento.png" alt="Sinal sobre ruído: achados provados ou descartados, workflow e arquivo de método"></td>
</tr>
<tr>
<td><b>Demo de revisão.</b> Um pull request com achados no código, cada um com caso e correção. As abas trocam para o resumo e a lista do que foi checado.</td>
<td><b>Sinal sobre ruído.</b> Poucos comentários, todos certos: suspeita sem caso concreto é descartada.</td>
</tr>
<tr>
<td><img src="docs/screenshots/how.png" alt="Como funciona: gatilho, método, investigar, provar e comentar"></td>
<td><img src="docs/screenshots/install.png" alt="Instalação em quatro passos e a lista de arquivos e secrets"></td>
</tr>
<tr>
<td><b>Como funciona.</b> Gatilho, método, investigar, provar, comentar. Ele lê o repositório, não só o diff.</td>
<td><b>Instalar.</b> Quatro passos do zero ao primeiro comentário, mais para que serve cada arquivo e secret.</td>
</tr>
<tr>
<td colspan="2"><img src="docs/screenshots/cta.png" alt="Chamada final: ponha o urso no seu próximo PR"></td>
</tr>
<tr>
<td colspan="2"><b>Chamada final.</b> Instalar no GitHub, ou seguir os passos.</td>
</tr>
</table>

A captura no topo é o hero.

As capturas mostram a versão em inglês; a versão em português tem o mesmo layout.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router) com TypeScript
- [Tailwind CSS](https://tailwindcss.com) 4
- [Motion](https://motion.dev) para animações (respeita `prefers-reduced-motion`)
- [Lenis](https://lenis.darkroom.engineering) para rolagem suave (desligado com movimento reduzido)
- [Biome](https://biomejs.dev) para lint e formatação
- [Bun](https://bun.sh) como gerenciador de pacotes

## Rodar do código

```bash
bun install
bun run dev
```

Abra http://localhost:3000.

| Script | O que faz |
| --- | --- |
| `bun run dev` | Servidor de desenvolvimento |
| `bun run build` | Build de produção |
| `bun run start` | Serve o build |
| `bun run lint` | `biome check` |
| `bun run format` | `biome format --write` |

Antes de commitar: `bun run lint && bun run build`.

## Idiomas

O inglês fica em `/` e o português do Brasil em `/pt-br`. Cada um é um route group (`src/app/(en)`, `src/app/(pt)`) que renderiza o mesmo `Landing` com outro dicionário. Os dicionários são `src/i18n/en.ts` e `src/i18n/pt-br.ts`, tipados por `src/i18n/types.ts`, então texto faltando quebra o build. Os metadados da página estão em `src/i18n/metadata.ts`.

## Onde fica cada coisa

| Caminho | O que tem |
| --- | --- |
| `src/content.ts` | Links e o diff de exemplo (dados que não mudam com o idioma) |
| `src/i18n/` | Dicionários, tipos, contexto e metadados |
| `src/components/landing.tsx` | Ordem da página |
| `src/components/nav.tsx`, `hero.tsx` | Nav flutuante e hero |
| `src/components/review-demo.tsx` | A revisão de PR fictícia, com abas |
| `src/components/bento.tsx` | Cards do bento "Sinal sobre ruído" |
| `src/components/cost.tsx`, `how-it-works.tsx`, `sections.tsx` | Custo, como funciona, comparação, instalação, roadmap, CTA final, rodapé |
| `src/components/term.tsx` | Bloco escuro de código e terminal (sem barra de rolagem visível) |
| `src/components/fx.tsx` | Efeitos: `Nodes`, `SpotCard` |
| `src/components/providers.tsx` | Lenis mais `MotionConfig` (movimento reduzido, offset das âncoras) |
| `src/components/ui.tsx` | `Section`, `Eyebrow`, `SectionHead`, `Reveal`, `CopyButton`, classes `BTN_*` |
| `src/components/bear.tsx`, `icons.tsx` | O urso e os ícones |
| `src/app/globals.css` | Tema do Tailwind e tokens |
