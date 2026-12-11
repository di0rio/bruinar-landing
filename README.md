<div align="center">

<img src=".github/assets/bruinar.svg" alt="Bruinar" width="96">

# Bruinar

**The PR reviewer that only flags what it can prove.**

Landing page · Next.js 16 · Tailwind 4 · English and Brazilian Portuguese · no tracking

[GitHub App](https://github.com/apps/bruinar) · [A quick tour](#a-quick-tour) · [Run from source](#run-from-source) · [Where things live](#where-things-live)

**English** · [Português (Brasil)](README.pt-BR.md)

<br>

<img src=".github/assets/bruinar-hero.png" alt="Bruinar's landing page: headline, install buttons and the start of the pull request review demo" width="100%">

</div>

<br>

The landing page for [Bruinar](https://github.com/apps/bruinar), built with Next.js, Tailwind and Motion.

Personal, open-source project. This repo has no license file yet, so no license is granted for now. Bruinar is not affiliated with Anthropic or GitHub.

## What it is

Bruinar is a GitHub App that reviews pull requests. It runs Claude Code in your own GitHub Actions, reads the code around the change and comments on the PR like a teammate. Every suspicion has to survive a concrete case (this input, this wrong result); the ones that don't are dropped before they reach the PR. No server, and it runs on your Claude plan.

- [Install the App](https://github.com/apps/bruinar/installations/new)
- [The App on GitHub](https://github.com/apps/bruinar)
- [This repo](https://github.com/di0rio/bruinar-landing)

The links live in `src/content.ts`.

The PR, the code and the times shown in the review demo are made up. They are examples, not real output.

## A quick tour

<table>
<tr>
<td width="50%"><img src="docs/screenshots/demo.png" alt="Review demo: a pull request diff with two bruinar comments"></td>
<td width="50%"><img src="docs/screenshots/bento.png" alt="Signal over noise: proven or dropped findings, workflow and method file"></td>
</tr>
<tr>
<td><b>Review demo.</b> A pull request with inline findings, each with a case and a fix. Tabs switch to the summary and the checklist.</td>
<td><b>Signal over noise.</b> Few comments, all right: suspicions without a concrete case are dropped.</td>
</tr>
<tr>
<td><img src="docs/screenshots/how.png" alt="How it works: trigger, method, investigate, prove and comment"></td>
<td><img src="docs/screenshots/install.png" alt="Install in four steps and the list of files and secrets"></td>
</tr>
<tr>
<td><b>How it works.</b> Trigger, method, investigate, prove, comment. It reads the repository, not just the diff.</td>
<td><b>Install.</b> Four steps from zero to the first comment, plus what each file and secret is for.</td>
</tr>
<tr>
<td colspan="2"><img src="docs/screenshots/cta.png" alt="Final call to action: put the bear on your next PR"></td>
</tr>
<tr>
<td colspan="2"><b>Final call.</b> Install on GitHub, or follow the steps.</td>
</tr>
</table>

The first screenshot at the top is the hero.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router) with TypeScript
- [Tailwind CSS](https://tailwindcss.com) 4
- [Motion](https://motion.dev) for animation (respects `prefers-reduced-motion`)
- [Lenis](https://lenis.darkroom.engineering) for smooth scrolling (off when motion is reduced)
- [Biome](https://biomejs.dev) for lint and format
- [Bun](https://bun.sh) as the package manager

## Run from source

```bash
bun install
bun run dev
```

Open http://localhost:3000.

| Script | What it does |
| --- | --- |
| `bun run dev` | Dev server |
| `bun run build` | Production build |
| `bun run start` | Serves the build |
| `bun run lint` | `biome check` |
| `bun run format` | `biome format --write` |

Before committing: `bun run lint && bun run build`.

## Languages

English lives at `/` and Brazilian Portuguese at `/pt-br`. Each is a route group (`src/app/(en)`, `src/app/(pt)`) that renders the same `Landing` with a different dictionary. The dictionaries are `src/i18n/en.ts` and `src/i18n/pt-br.ts`, typed by `src/i18n/types.ts`, so a missing string fails the build. Page metadata is in `src/i18n/metadata.ts`.

## Where things live

| Path | What it holds |
| --- | --- |
| `src/content.ts` | Links and the sample diff (data that doesn't change with the language) |
| `src/i18n/` | Dictionaries, types, context and metadata |
| `src/components/landing.tsx` | Page order |
| `src/components/nav.tsx`, `hero.tsx` | Floating nav and hero |
| `src/components/review-demo.tsx` | The fictional PR review, with tabs |
| `src/components/bento.tsx` | "Signal over noise" bento cards |
| `src/components/cost.tsx`, `how-it-works.tsx`, `sections.tsx` | Cost, how it works, comparison, install, roadmap, final CTA, footer |
| `src/components/term.tsx` | Dark code and terminal block (no visible scrollbars) |
| `src/components/fx.tsx` | Effects: `Nodes`, `SpotCard` |
| `src/components/providers.tsx` | Lenis plus `MotionConfig` (reduced motion, anchor offset) |
| `src/components/ui.tsx` | `Section`, `Eyebrow`, `SectionHead`, `Reveal`, `CopyButton`, `BTN_*` classes |
| `src/components/bear.tsx`, `icons.tsx` | The bear and icons |
| `src/app/globals.css` | Tailwind theme and tokens |
