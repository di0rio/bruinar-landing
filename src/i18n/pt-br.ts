import type { Dict } from "./types";

export const ptBR: Dict = {
  meta: {
    title: "Bruinar, revisor de PR",
    description:
      "Revisor de pull request que roda o Claude Code no seu GitHub Actions e só aponta o que consegue provar. Sem servidor, com o seu plano do Claude.",
  },
  nav: {
    label: "Principal",
    links: {
      how: "Como funciona",
      compare: "Comparação",
      install: "Instalar",
      next: "O que vem",
    },
    openSource: "Código aberto",
    install: "Instalar",
    switchLabel: "Read in English",
    switchTo: "EN",
    shortcut: "Aperte I para instalar",
  },
  copy: {
    idle: "Copiar",
    done: "Copiado",
    fail: "Selecione e copie",
    aria: "Copiar {value}",
  },
  hero: {
    star: "curtiu? dá uma estrela",
    chipTag: "Novo",
    chip: "Peça uma revisão comentando @bruinar",
    lead: "O revisor de PR que só aponta o que",
    marked: "consegue provar.",
    text: "Bruinar roda o Claude Code no seu GitHub Actions, investiga o código e comenta no PR como um colega. Poucos achados, todos com caso concreto.",
    primary: "Instalar no GitHub",
    secondary: "Ver como funciona",
    installLine: "Ou, na pasta do projeto, no Claude Code:",
    checks: ["Código aberto", "Sem servidor", "Usa o seu plano do Claude"],
  },
  demo: {
    label: "Exemplo de revisão",
    tabs: ["Achado na linha", "Resumo e veredito", "O que ele investigou"],
    address: "acme/editor · Pull request #58",
    prTitle: "Split de rascunho mantém o texto inteiro",
    open: "Aberto",
    prMeta: "ana quer fazer merge de 1 commit em main · 1 arquivo alterado",
    reading: "bruinar está lendo",
    replay: "Revisar de novo",
    reviewedNow: "revisou agora",
    case: "Caso:",
    fix: "Correção:",
    findings: [
      {
        sev: "must",
        label: "Must fix",
        title: "`second` herda o `id` de `draft`.",
        caso: "`save` faz upsert por `id` (src/db/save.ts:31). No split do rascunho 42, o segundo save grava por cima do primeiro e metade do texto some.",
        fix: "`{ ...draft, id: newId(), body: draft.body.slice(at) }`",
      },
      {
        sev: "should",
        label: "Should fix",
        title: "Dois `save` seguidos, sem transação.",
        caso: "Se `save(second)` falha por rede, `first` já foi gravado com o texto cortado.",
        fix: "Grave as duas partes dentro de `db.transaction(...)`.",
      },
    ],
    summaryLabel: "Resumo da revisão",
    verdict: "Veredito: corrige o 1 e o 2 primeiro.",
    leftOut:
      "3 suspeitas ficaram de fora por não terem caso concreto: nome de variável, `at` negativo (nenhum chamador passa) e performance do `slice`.",
    investigation: [
      ["Pegou o método de revisão em `.github/bruinar.md` da main", "0:02"],
      ["Leu o PR e o diff de `src/editor/split.ts`", "0:05"],
      ["Abriu `src/db/save.ts`: `save` faz upsert por `id`", "0:21"],
      ["`grep splitPost`: 2 chamadores, nenhum passa `at` negativo", "0:34"],
      ["Leu o `CLAUDE.md`: rascunho tem teto de 200 KB", "0:41"],
      ["Postou 2 comentários na linha e o resumo", "1:12"],
    ],
    stickers: {
      noServer: { title: "Nenhum servidor", text: "roda no seu Actions" },
      concrete: {
        title: "Só com caso concreto",
        text: "esta entrada, este erro",
      },
    },
    footnote: "Exemplo: o PR, o código e os tempos são fictícios.",
  },
  cost: {
    label: "Custo",
    amount: "R$ 0",
    extra: "a mais",
    perReview: "por revisão.",
    text: "Cada revisão sai do limite do plano do Claude que você já paga, como uma conversa no Claude Code. Sem API paga, sem assinatura por dev. E entre um PR e outro, ele dorme.",
    cards: [
      {
        title: "Nenhum servidor",
        text: "Roda nas máquinas do GitHub Actions. Em repositório público, os minutos são grátis.",
      },
      {
        title: "O método é seu",
        text: "O jeito de revisar mora em .github/bruinar.md. Edite o arquivo e a revisão muda.",
      },
      {
        title: "Só lê e comenta",
        text: "Nunca edita código nem faz push. Seu código não passa por nenhum terceiro além da Anthropic.",
      },
      {
        title: "O que ele ignora",
        text: "PR de fork, PR em rascunho, Dependabot e Renovate. E nunca roda a cada push.",
      },
    ],
    footnote:
      "$0 é o custo extra. As revisões saem do seu plano do Claude, e os minutos do Actions só são grátis em repositório público.",
  },
  bento: {
    label: "Sinal, não ruído",
    title: "Poucos comentários. Todos certos.",
    text: "Toda suspeita precisa sobreviver a um caso concreto. As que não sobrevivem são descartadas antes de chegar ao seu PR.",
    log: {
      title: "review.log",
      heading: "Provado ou descartado",
      text: "Toda suspeita é testada contra um caso concreto. Só o que sobrevive vira comentário.",
      count: "{ok} provados · {no} descartados",
      proven: "provado:",
      dropped: "descartado:",
      caption: "Exemplo: linhas inventadas, não é saída real.",
      lines: [
        ["ok", "second herda o id, draft 42 sobrescrito"],
        ["no", "nome de variável, estilo sem caso"],
        ["ok", "dois save sem transação, texto cortado se a rede cair"],
        ["no", "at negativo, nenhum chamador passa isso"],
        ["no", "implicância de estilo sem prova"],
        ["no", "desempenho do slice, sem caso"],
      ],
    },
    diff: {
      title: "Um caso concreto, não um palpite",
      text: "Cada achado diz a entrada e o resultado errado a que ela leva.",
    },
    actions: {
      title: "Roda no seu Actions",
      text: "Um workflow de cerca de 100 linhas. Nenhum servidor para manter.",
    },
    method: {
      title: "Seu método, em um arquivo",
      text: "Edite o .github/bruinar.md e a revisão muda. Ele sempre vem da main.",
    },
    triggers: {
      title: "Só quando você pede",
      text: "Quando um PR abre, com a etiqueta bruinar ou com um comentário @bruinar.",
      chips: ["opened", "ready_for_review", "label: bruinar", "@bruinar"],
      never: "nunca: todo push",
    },
  },
  how: {
    label: "Como funciona",
    title: "Ele lê o código, não só o diff.",
    text: "Antes de apontar qualquer coisa, o Bruinar anda pelo repositório como um agente. Se não acha um caso concreto, não comenta.",
    steps: [
      {
        id: "gatilho",
        name: "Gatilho",
        hint: "PR aberto ou etiqueta",
        title: "Ele acorda quando você pede",
        points: [
          "Um PR é aberto, reaberto ou sai de rascunho.",
          "Alguém põe a etiqueta `bruinar`. Ele tira a etiqueta no fim; para pedir de novo, coloque outra vez.",
          "Alguém com acesso de escrita comenta `@bruinar`, com o workflow já na main.",
          "Nunca a cada push, para não gastar o seu plano.",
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
          [["    types: [created]   "], ["# só com @bruinar", "dim"]],
        ],
      },
      {
        id: "metodo",
        name: "Método",
        hint: "vem sempre da main",
        title: "As regras são suas, num arquivo",
        points: [
          "Ele pega o `.github/bruinar.md` da main, não o da branch do PR. Ninguém muda o método dentro do próprio PR.",
          "O método diz o formato do achado, as severidades e o que nunca comentar.",
        ],
        term: [
          [["# .github/bruinar.md", "dim"]],
          [["- Só vira achado o que tem caso concreto:"]],
          [["  esta entrada leva a este resultado errado."]],
          [["- Severidade: Must fix, Should fix, Nice to have."]],
          [["- Feche com um veredito."]],
        ],
      },
      {
        id: "investiga",
        name: "Investiga",
        hint: "arquivos, grep, regras",
        title: "Anda pelo código como um agente",
        points: [
          "Lê o PR e o diff.",
          "Abre os arquivos em volta e procura com grep quem chama cada função alterada.",
          "Lê as regras do projeto em `CLAUDE.md` ou `AGENTS.md`.",
        ],
        term: [
          [["✓ ", "ok"], ["leu src/editor/split.ts"]],
          [["✓ ", "ok"], ["abriu src/db/save.ts "], ["upsert por id", "dim"]],
          [["✓ ", "ok"], ["grep splitPost "], ["2 chamadores", "dim"]],
          [["✓ ", "ok"], ["leu CLAUDE.md"]],
        ],
      },
      {
        id: "prova",
        name: "Prova",
        hint: "sem caso, sem achado",
        title: "Cada suspeita precisa de um caso",
        points: [
          "Para cada suspeita, ele procura uma entrada real que leve a um resultado errado.",
          "Se não acha, a suspeita fica de fora. É por isso que ele comenta pouco.",
        ],
        term: [
          [
            ["✓ ", "ok"],
            ["second herda id     "],
            ["rascunho 42 sobrescrito", "dim"],
          ],
          [
            ["✓ ", "ok"],
            ["save sem transação  "],
            ["rede cai, texto cortado", "dim"],
          ],
          [
            ["✗ ", "no"],
            ["at negativo         "],
            ["nenhum chamador passa", "dim"],
          ],
          [["✗ ", "no"], ["nome de variável    "], ["estilo, sem caso", "dim"]],
        ],
      },
      {
        id: "comenta",
        name: "Comenta",
        hint: "na linha, com veredito",
        title: "Fala como um colega revisando",
        points: [
          "Um comentário na linha de cada achado: severidade, problema, caso concreto e correção.",
          'Um resumo no fim com o veredito: "Ship" ou "corrige o 1 e o 3 primeiro".',
          "Sai como `bruinar[bot]`, com o urso.",
        ],
        term: [
          [["bruinar[bot]", "key"], [" comentou em src/editor/split.ts:14"]],
          [["  Must fix · second herda o id de draft"]],
          [[""]],
          [["bruinar[bot]", "key"], [" revisou"]],
          [["  Veredito: corrige o 1 e o 2 primeiro."]],
        ],
      },
    ],
  },
  compare: {
    label: "Comparação",
    title: "Bruinar ou CodeRabbit?",
    text: "Os dois revisam PR. Um é um workflow que você controla, o outro é um produto completo. Escolha pelo que importa para você.",
    rows: [
      [
        "Infra",
        "Workflow de umas 100 linhas, sem servidor",
        "SaaS com servidor, webhooks e fila",
      ],
      [
        "Custo",
        "O seu plano do Claude, que você já paga",
        "Assinatura por dev (grátis para open source)",
      ],
      [
        "Quando roda",
        "Só quando você pede ou quando o PR abre",
        "A cada push, de forma incremental",
      ],
      [
        "Método",
        "Um arquivo .md que você edita",
        "Configuração no .coderabbit.yaml mais o motor fechado deles",
      ],
      ["Código", "Seu, aberto, você muda tudo", "Fechado"],
      [
        "Filosofia",
        "Poucos achados, todos com caso concreto",
        "Mais cobertura: resumo, walkthrough, diagramas, sugestões de estilo",
      ],
    ],
    winsBruinar: "Onde o Bruinar ganha",
    winsBruinarList: [
      "Custo zero a mais.",
      "Nenhum código seu passa por um terceiro além da Anthropic.",
      "O método de revisão é seu e muda num arquivo.",
      "Menos ruído: feito para comentar pouco e certo.",
    ],
    winsOther: "Onde o CodeRabbit ganha hoje",
    winsOtherList: [
      "Revisão incremental a cada commit.",
      "Conversa no fio do comentário.",
      "Memória do que você aceitou ou recusou.",
      "Linters e scanners de segurança junto.",
      "Resumo e diagrama do PR.",
      "Uma equipe inteira mantendo o produto.",
    ],
    note: "A comparação segue o que o CodeRabbit anunciava quando esta página foi escrita. Confira o site deles: os recursos mudam rápido.",
  },
  install: {
    label: "Instalar",
    title: "Do zero ao primeiro comentário em quatro passos.",
    text: "Uma skill do Claude Code faz quase tudo. Você só instala o App e grava as credenciais pelo seu terminal.",
    steps: [
      {
        title: "Rode a skill",
        text: "Na pasta do projeto, o Claude Code escreve o bruinar.md, abre o PR ci/bruinar e cria a etiqueta.",
        copy: "/bruinar",
      },
      {
        title: "Instale o App",
        text: "Na sua conta ou organização, só nos repositórios que você escolher.",
        copy: "github.com/apps/bruinar",
        link: true,
      },
      {
        title: "Grave as credenciais",
        text: "No seu terminal, não no chat. O token.sh esconde o token, testa e só salva se funcionar.",
        copy: "~/.claude/skills/bruinar/scripts/token.sh dono/repo",
      },
      {
        title: "Faça o merge",
        text: "O PR da instalação já sai revisado. Depois do merge, @bruinar em comentário também funciona.",
        copy: "@bruinar",
      },
    ],
    open: "Abrir",
    piece: "Peça",
    purpose: "Para quê",
    pieces: [
      [
        ".github/workflows/review.yml",
        "Diz quando o bot roda e o que ele pode fazer.",
      ],
      [
        ".github/bruinar.md",
        "O método de revisão. Edite para mudar o jeito de revisar.",
      ],
      [
        "CLAUDE_CODE_OAUTH_TOKEN",
        "Secret do repo. Paga a revisão com o seu plano.",
      ],
      [
        "BRUINAR_APP_ID · BRUINAR_APP_KEY",
        "Fazem o comentário sair com o nome e o urso. Sem eles, sai como `github-actions[bot]`.",
      ],
    ],
    warning:
      "Não crie `ANTHROPIC_API_KEY` num repo com o Bruinar: com ela, o Claude Code passa a cobrar pela API. E não cole token nem `.pem` em nenhum chat.",
  },
  roadmap: {
    label: "O que vem",
    title: "Depois do MVP.",
    text: "O que levaria o Bruinar além de um revisor que comenta pouco e certo.",
    items: [
      [
        "Precisão",
        "Verificação cruzada",
        "Um segundo agente (Codex ou Gemini) confere cada achado antes de publicar.",
      ],
      [
        "Velocidade",
        "Revisão incremental",
        "Só o que mudou desde a última revisão, sem repetir achado.",
      ],
      [
        "Conversa",
        "Responder no fio",
        "Você responde a um achado e ele confere de novo: marca como resolvido ou rebate.",
      ],
      [
        "Medição",
        "Medir em PRs antigos",
        "Rodar nos PRs em que já se sabe quais bugs passaram e contar acertos e falsos positivos.",
      ],
    ],
  },
  final: {
    title: "Ponha o urso pra revisar seu próximo PR.",
    pills: ["Código aberto", "Sem servidor", "Seu plano do Claude"],
    primary: "Instalar no GitHub",
    secondary: "Ver os passos",
  },
  footer: {
    navLabel: "Rodapé",
    app: "GitHub App",
    owner: "di0rio no GitHub",
    tagline: "Revisa pouco, revisa certo.",
  },
};
