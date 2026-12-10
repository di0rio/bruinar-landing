// Dados que não mudam com o idioma. Os textos ficam em src/i18n.

export const APP_URL = "https://github.com/apps/bruinar";
export const INSTALL_URL = "https://github.com/apps/bruinar/installations/new";
export const REPO_URL = "https://github.com/di0rio/bruinar-landing";
export const OWNER_URL = "https://github.com/di0rio";

export type DiffLine = {
  n: number;
  kind: "ctx" | "add" | "del";
  code: string;
  finding?: number;
};

// Código de exemplo, fictício.
export const DIFF: DiffLine[] = [
  {
    n: 12,
    kind: "ctx",
    code: "export async function splitPost(draft: Draft, at: number) {",
  },
  {
    n: 13,
    kind: "del",
    code: "  const [a, b] = [draft.body.slice(0, at), draft.body.slice(at)]",
  },
  { n: 14, kind: "del", code: "  return createDrafts(draft, a, b)" },
  {
    n: 13,
    kind: "add",
    code: "  const first = { ...draft, body: draft.body.slice(0, at) }",
  },
  {
    n: 14,
    kind: "add",
    code: "  const second = { ...draft, body: draft.body.slice(at) }",
    finding: 0,
  },
  { n: 15, kind: "add", code: "  await save(first)" },
  { n: 16, kind: "add", code: "  await save(second)", finding: 1 },
  { n: 17, kind: "add", code: "  return [first, second]" },
  { n: 18, kind: "ctx", code: "}" },
];
