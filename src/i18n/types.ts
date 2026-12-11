export type Lang = "en" | "pt-br";

export type Tone = "dim" | "ok" | "no" | "key";
export type TermLine = [string, Tone?][];

export type Finding = {
  sev: "must" | "should";
  label: string;
  title: string;
  caso: string;
  fix: string;
};

export type Step = {
  id: string;
  name: string;
  hint: string;
  title: string;
  points: string[];
  term: TermLine[];
};

export type Card = { title: string; text: string };

export type Dict = {
  meta: { title: string; description: string };
  nav: {
    label: string;
    links: { how: string; compare: string; install: string; next: string };
    openSource: string;
    install: string;
    switchLabel: string;
    switchTo: string;
    shortcut: string;
  };
  copy: { idle: string; done: string; fail: string; aria: string };
  hero: {
    star: string;
    chipTag: string;
    chip: string;
    lead: string;
    marked: string;
    text: string;
    primary: string;
    secondary: string;
    installLine: string;
    checks: string[];
  };
  demo: {
    label: string;
    tabs: string[];
    address: string;
    prTitle: string;
    open: string;
    prMeta: string;
    reading: string;
    replay: string;
    reviewedNow: string;
    case: string;
    fix: string;
    findings: Finding[];
    summaryLabel: string;
    verdict: string;
    leftOut: string;
    investigation: [string, string][];
    stickers: { noServer: Card; concrete: Card };
    footnote: string;
  };
  cost: {
    label: string;
    amount: string;
    extra: string;
    perReview: string;
    text: string;
    cards: Card[];
    footnote: string;
  };
  bento: {
    label: string;
    title: string;
    text: string;
    log: {
      title: string;
      count: string;
      proven: string;
      dropped: string;
      caption: string;
      heading: string;
      text: string;
      lines: ["ok" | "no", string][];
    };
    diff: Card;
    actions: Card;
    method: Card;
    triggers: Card & { chips: string[]; never: string };
  };
  how: {
    label: string;
    title: string;
    text: string;
    steps: Step[];
  };
  compare: {
    label: string;
    title: string;
    text: string;
    rows: [string, string, string][];
    winsBruinar: string;
    winsBruinarList: string[];
    winsOther: string;
    winsOtherList: string[];
    note: string;
  };
  install: {
    label: string;
    title: string;
    text: string;
    steps: { title: string; text: string; copy: string; link?: boolean }[];
    open: string;
    piece: string;
    purpose: string;
    pieces: [string, string][];
    warning: string;
  };
  roadmap: {
    label: string;
    title: string;
    text: string;
    items: [string, string, string][];
  };
  final: {
    title: string;
    pills: string[];
    primary: string;
    secondary: string;
  };
  footer: { navLabel: string; app: string; owner: string; tagline: string };
};
