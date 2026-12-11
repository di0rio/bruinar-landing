# Bruinar landing

Landing page do Bruinar (GitHub App que roda o Claude Code no GitHub Actions do usuário e só comenta o que consegue provar). Next.js 16 + Tailwind 4 + Motion + Lenis, Biome, Bun. Inglês em `/`, português em `/pt-br`.

## Decisões (não reabrir sem motivo novo)

- Tema claro; manter a paleta original, o `.hl-bar` e a nota manuscrita.
- Sem movimento preso ao scroll nem sticky; só reveals que rodam uma vez.
- Botões sem transform magnético ou de hover; o hover muda só sombra e cor.
- Sem barra de rolagem visível dentro de blocos de código.
- Cards da mesma seção compartilham a mesma estrutura.
- **Nunca inventar dado**: sem depoimento, logo de cliente nem métrica. A demo é fictícia e diz isso.
- Todo texto em en + pt-br (`src/i18n`); o tipo `Dict` quebra o build se faltar.
- Respeitar `prefers-reduced-motion`; o Lenis fica desligado nesse caso.
- Referências de design: landings de dev tools do Mobbin e cal.com (sombras em camadas e rings).

## Mapa do código

- `src/content.ts`: links e diff de exemplo (não dependem do idioma).
- `src/i18n/`: `en.ts`, `pt-br.ts`, `types.ts`, `context.tsx`, `metadata.ts`. Rotas em `src/app/(en)` e `src/app/(pt)/pt-br`.
- `src/components/landing.tsx`: ordem das seções.
- `hero.tsx`, `nav.tsx`, `review-demo.tsx`, `bento.tsx`, `cost.tsx`, `how-it-works.tsx`, `sections.tsx` (comparação, instalar, roadmap, CTA, rodapé).
- `term.tsx` (bloco de código escuro), `fx.tsx` (Nodes, SpotCard), `bear.tsx`, `icons.tsx`.
- `providers.tsx`: Lenis + `MotionConfig`. `ui.tsx`: `Section`, `Eyebrow`, `SectionHead`, `Reveal`, `CopyButton`, classes `BTN_*`.
- `src/app/globals.css`: tema e tokens do Tailwind.

## Armadilhas

- O Next 16 difere do que você conhece: leia `node_modules/next/dist/docs` antes de mexer em API do Next (ver `AGENTS.md`).
- `bun run format` no Windows mexe nas quebras de linha de tudo: formate só os arquivos que você editou (`bunx biome format --write <arquivo>`).
- O Lenis ignora `scroll-padding-top`; o offset das âncoras está em `providers.tsx`.

## Convenções

- Commits em inglês, Conventional Commits, imperativo e curtos. Sem trailer `Co-Authored-By`.
- Comentários explicam o porquê, não o quê.
- Antes de dar por concluído: `bun run lint && bun run build`.
