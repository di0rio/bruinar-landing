import type { Dict } from "./types";

export const en: Dict = {
  meta: {
    title: "Bruinar, the PR reviewer",
    description:
      "A pull request reviewer that runs Claude Code in your GitHub Actions and only flags what it can prove. No server, on your Claude plan.",
  },
  nav: {
    label: "Main",
    links: {
      how: "How it works",
      compare: "Comparison",
      install: "Install",
      next: "What's next",
    },
    openSource: "Open source",
    install: "Install",
    switchLabel: "Ler em português",
    switchTo: "PT",
    shortcut: "Press I to install",
  },
  copy: {
    idle: "Copy",
    done: "Copied",
    fail: "Select and copy",
    aria: "Copy {value}",
  },
  hero: {
    star: "like it? star it",
    chipTag: "New",
    chip: "Ask for a review by commenting @bruinar",
    lead: "The PR reviewer that only flags what it",
    marked: "can prove.",
    text: "Bruinar runs Claude Code in your GitHub Actions, reads the code around the change and comments on the PR like a teammate. Few findings, each with a concrete case.",
    primary: "Install on GitHub",
    secondary: "See how it works",
    installLine: "Or, in your project folder, in Claude Code:",
    checks: ["Open source", "No server", "Runs on your Claude plan"],
  },
  demo: {
    label: "Review example",
    tabs: ["Inline finding", "Summary and verdict", "What it checked"],
    address: "acme/editor · Pull request #58",
    prTitle: "Draft split keeps the whole text",
    open: "Open",
    prMeta: "ana wants to merge 1 commit into main · 1 file changed",
    reading: "bruinar is reading",
    replay: "Review again",
    reviewedNow: "reviewed just now",
    case: "Case:",
    fix: "Fix:",
    findings: [
      {
        sev: "must",
        label: "Must fix",
        title: "`second` inherits the `id` of `draft`.",
        caso: "`save` upserts by `id` (src/db/save.ts:31). When draft 42 is split, the second save overwrites the first and half of the text is lost.",
        fix: "`{ ...draft, id: newId(), body: draft.body.slice(at) }`",
      },
      {
        sev: "should",
        label: "Should fix",
        title: "Two `save` calls in a row, with no transaction.",
        caso: "If `save(second)` fails on the network, `first` is already saved with the text cut off.",
        fix: "Save both parts inside `db.transaction(...)`.",
      },
    ],
    summaryLabel: "Review summary",
    verdict: "Verdict: fix 1 and 2 first.",
    leftOut:
      "3 suspicions were left out because none had a concrete case: a variable name, a negative `at` (no caller passes one) and `slice` performance.",
    investigation: [
      ["Loaded the review method from `.github/bruinar.md` on main", "0:02"],
      ["Read the PR and the diff of `src/editor/split.ts`", "0:05"],
      ["Opened `src/db/save.ts`: `save` upserts by `id`", "0:21"],
      ["`grep splitPost`: 2 callers, none passes a negative `at`", "0:34"],
      ["Read `CLAUDE.md`: drafts are capped at 200 KB", "0:41"],
      ["Posted 2 inline comments and the summary", "1:12"],
    ],
    stickers: {
      noServer: { title: "No server", text: "runs in your Actions" },
      concrete: { title: "Concrete cases only", text: "this input, this bug" },
    },
    footnote: "Example: the PR, the code and the timings are made up.",
  },
  cost: {
    label: "Cost",
    amount: "$0",
    extra: "extra",
    perReview: "per review.",
    text: "Each review comes out of the Claude plan you already pay for, like a conversation in Claude Code. No paid API, no per-seat subscription. Between PRs, it sleeps.",
    cards: [
      {
        title: "No server",
        text: "Runs on GitHub Actions machines. On public repositories the minutes are free.",
      },
      {
        title: "Your method",
        text: "How it reviews lives in .github/bruinar.md. Edit the file and the review changes.",
      },
      {
        title: "Reads and comments only",
        text: "Never edits code or pushes. Your code goes to no third party other than Anthropic.",
      },
      {
        title: "What it skips",
        text: "PRs from forks, draft PRs, Dependabot and Renovate. And it never runs on every push.",
      },
    ],
    footnote:
      "$0 is the extra cost. The reviews are paid by your Claude plan, and Actions minutes are free only on public repositories.",
  },
  bento: {
    label: "Signal over noise",
    title: "Few comments. All of them right.",
    text: "Every suspicion has to survive a concrete case. The ones that don't are dropped before they reach your PR.",
    log: {
      title: "review.log",
      heading: "Proven or dropped",
      text: "Every suspicion is tested against a concrete case. Only what survives becomes a comment.",
      count: "{ok} proven · {no} dropped",
      proven: "proven:",
      dropped: "dropped:",
      caption: "Example: made-up lines, not real output.",
      lines: [
        ["ok", "second inherits id, draft 42 overwritten"],
        ["no", "variable name, style with no case"],
        ["ok", "save twice with no transaction, text cut on a network drop"],
        ["no", "negative at, no caller passes it"],
        ["no", "unverified style nit"],
        ["no", "slice performance, no case"],
      ],
    },
    diff: {
      title: "A concrete case, not a hunch",
      text: "Each finding names the input and the wrong result it leads to.",
    },
    actions: {
      title: "Runs in your Actions",
      text: "A workflow of about 100 lines. No server to host.",
    },
    method: {
      title: "Your method, one file",
      text: "Edit .github/bruinar.md and the review changes. It always loads from main.",
    },
    triggers: {
      title: "Only when you ask",
      text: "When a PR opens, with the bruinar label or with an @bruinar comment.",
      chips: ["opened", "ready_for_review", "label: bruinar", "@bruinar"],
      never: "never: every push",
    },
  },
  how: {
    label: "How it works",
    title: "It reads the code, not just the diff.",
    text: "Before it flags anything, Bruinar walks the repository like an agent. If it can't find a concrete case, it doesn't comment.",
    steps: [
      {
        id: "trigger",
        name: "Trigger",
        hint: "PR opened or label",
        title: "It wakes up when you ask",
        points: [
          "A PR is opened, reopened or marked ready for review.",
          "Someone adds the `bruinar` label. It removes the label when done; to ask again, add it again.",
          "Someone with write access comments `@bruinar`, once the workflow is on main.",
          "Never on every push, so it doesn't spend your plan.",
        ],
        term: [
          [["# .github/workflows/review.yml", "dim"]],
          [["on:"]],
          [["  pull_request:"]],
          [
            ["    types: [opened, "],
            ["ready_for_review", "key"],
            [", reopened, "],
            ["labeled", "key"],
            ["]"],
          ],
          [["  issue_comment:"]],
          [["    types: [created]   "], ["# @bruinar only", "dim"]],
        ],
      },
      {
        id: "method",
        name: "Method",
        hint: "always from main",
        title: "The rules are yours, in one file",
        points: [
          "It loads `.github/bruinar.md` from main, not from the PR branch. Nobody can change the method inside their own PR.",
          "The method sets the finding format, the severities and what never to comment on.",
        ],
        term: [
          [["# .github/bruinar.md", "dim"]],
          [["- A finding needs a concrete case:"]],
          [["  this input leads to this wrong result."]],
          [["- Severity: Must fix, Should fix, Nice to have."]],
          [["- End with a verdict."]],
        ],
      },
      {
        id: "investigate",
        name: "Investigate",
        hint: "files, grep, rules",
        title: "It walks the code like an agent",
        points: [
          "Reads the PR and the diff.",
          "Opens the files around it and greps for every caller of each changed function.",
          "Reads the project rules in `CLAUDE.md` or `AGENTS.md`.",
        ],
        term: [
          [["✓ ", "ok"], ["read src/editor/split.ts"]],
          [["✓ ", "ok"], ["opened src/db/save.ts "], ["upsert by id", "dim"]],
          [["✓ ", "ok"], ["grep splitPost "], ["2 callers", "dim"]],
          [["✓ ", "ok"], ["read CLAUDE.md"]],
        ],
      },
      {
        id: "prove",
        name: "Prove",
        hint: "no case, no finding",
        title: "Every suspicion needs a case",
        points: [
          "For each suspicion, it looks for a real input that leads to a wrong result.",
          "If it finds none, the suspicion is dropped. That's why it comments so little.",
        ],
        term: [
          [
            ["✓ ", "ok"],
            ["second inherits id   "],
            ["draft 42 overwritten", "dim"],
          ],
          [
            ["✓ ", "ok"],
            ["save, no transaction "],
            ["network drops, text cut", "dim"],
          ],
          [
            ["✗ ", "no"],
            ["negative at          "],
            ["no caller passes it", "dim"],
          ],
          [["✗ ", "no"], ["variable name        "], ["style, no case", "dim"]],
        ],
      },
      {
        id: "comment",
        name: "Comment",
        hint: "inline, with a verdict",
        title: "It talks like a teammate reviewing",
        points: [
          "One comment on the line of each finding: severity, problem, concrete case and fix.",
          'A summary at the end with the verdict: "Ship" or "fix 1 and 3 first".',
          "Posts as `bruinar[bot]`, with the bear.",
        ],
        term: [
          [["bruinar[bot]", "key"], [" commented on src/editor/split.ts:14"]],
          [["  Must fix · second inherits the id of draft"]],
          [[""]],
          [["bruinar[bot]", "key"], [" reviewed"]],
          [["  Verdict: fix 1 and 2 first."]],
        ],
      },
    ],
  },
  compare: {
    label: "Comparison",
    title: "Bruinar or CodeRabbit?",
    text: "Both review PRs. One is a workflow you control, the other is a full product. Pick by what matters to you.",
    rows: [
      [
        "Infra",
        "A workflow of about 100 lines, no server",
        "SaaS with servers, webhooks and a queue",
      ],
      [
        "Cost",
        "The Claude plan you already pay for",
        "Per-seat subscription (free for open source)",
      ],
      [
        "When it runs",
        "Only when you ask or when the PR opens",
        "On every push, incrementally",
      ],
      [
        "Method",
        "A .md file you edit",
        ".coderabbit.yaml plus their closed engine",
      ],
      ["Code", "Yours, open, change anything", "Closed"],
      [
        "Philosophy",
        "Few findings, each with a concrete case",
        "More coverage: summary, walkthrough, diagrams, style suggestions",
      ],
    ],
    winsBruinar: "Where Bruinar wins",
    winsBruinarList: [
      "Zero extra cost.",
      "Your code goes to no third party other than Anthropic.",
      "The review method is yours and lives in one file.",
      "Less noise: built to comment little and be right.",
    ],
    winsOther: "Where CodeRabbit wins today",
    winsOtherList: [
      "Incremental review on every commit.",
      "Replies in the comment thread.",
      "Memory of what you accepted or dismissed.",
      "Linters and security scanners alongside.",
      "PR summary and diagram.",
      "A whole team maintaining the product.",
    ],
    note: "This comparison reflects what CodeRabbit advertised when this page was written. Check their site: features change fast.",
  },
  install: {
    label: "Install",
    title: "From zero to first comment in four steps.",
    text: "A Claude Code skill does most of the work. You install the App and save the credentials from your terminal.",
    steps: [
      {
        title: "Run the skill",
        text: "In your project folder, Claude Code writes bruinar.md, opens the ci/bruinar PR and creates the label.",
        copy: "/bruinar",
      },
      {
        title: "Install the App",
        text: "On your account or organization, only on the repositories you pick.",
        copy: "github.com/apps/bruinar",
        link: true,
      },
      {
        title: "Save the credentials",
        text: "In your terminal, not in a chat. token.sh hides the token, tests it and only saves it if it works.",
        copy: "~/.claude/skills/bruinar/scripts/token.sh owner/repo",
      },
      {
        title: "Merge it",
        text: "The install PR is reviewed right away. After the merge, @bruinar in a comment works too.",
        copy: "@bruinar",
      },
    ],
    open: "Open",
    piece: "Piece",
    purpose: "What it's for",
    pieces: [
      [
        ".github/workflows/review.yml",
        "Sets when the bot runs and what it may do.",
      ],
      [
        ".github/bruinar.md",
        "The review method. Edit it to change how it reviews.",
      ],
      [
        "CLAUDE_CODE_OAUTH_TOKEN",
        "Repository secret. Pays for the review with your plan.",
      ],
      [
        "BRUINAR_APP_ID · BRUINAR_APP_KEY",
        "Make the comment show the bear's name and avatar. Without them, it posts as `github-actions[bot]`.",
      ],
    ],
    warning:
      "Don't create `ANTHROPIC_API_KEY` in a repository that uses Bruinar: with it, Claude Code bills the API instead. And never paste a token or a `.pem` into any chat.",
  },
  roadmap: {
    label: "What's next",
    title: "After the MVP.",
    text: "What would take Bruinar beyond a reviewer that comments little and gets it right.",
    items: [
      [
        "Precision",
        "Cross-check",
        "A second agent (Codex or Gemini) checks every finding before it's posted.",
      ],
      [
        "Speed",
        "Incremental review",
        "Only what changed since the last review, without repeating findings.",
      ],
      [
        "Conversation",
        "Reply in the thread",
        "You reply to a finding and it checks again: marks it resolved or pushes back.",
      ],
      [
        "Measurement",
        "Test on past PRs",
        "Run it on PRs where the escaped bugs are known, and count hits and false positives.",
      ],
    ],
  },
  final: {
    title: "Put the bear on your next PR.",
    pills: ["Open source", "No server", "Your Claude plan"],
    primary: "Install on GitHub",
    secondary: "See the steps",
  },
  footer: {
    navLabel: "Footer",
    app: "GitHub App",
    owner: "di0rio on GitHub",
    tagline: "Few comments, all of them right.",
  },
};
