export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  status: "produto" | "ferramenta" | "biblioteca" | "vitrine";
  links: {
    label: string;
    href: string;
  }[];
};

export const projects: Project[] = [
  {
    slug: "janus",
    name: "Janus",
    tagline: "Assistente pessoal que não manda seus dados pra lugar nenhum",
    description:
      "Tarefas, lembretes, agenda, chat com IA (no seu Ollama, num modelo que roda dentro do navegador ou no seu próprio orquestrador), reunião gravada, transcrita e resumida, e conexão com Notion e Obsidian. Roda na sua máquina ou no seu navegador, sem conta e sem backend meu no meio. Sai como extensão (Chrome, Edge e Firefox) e como app web self-hosted, com a mesma base de código.",
    stack: ["Manifest V3", "Java 17+ (Javalin)", "Ollama", "WebLLM", "Whisper local"],
    status: "produto",
    links: [{ label: "Abrir o Janus", href: "/janus" }],
  },
  {
    slug: "software-factory",
    name: "Software Factory",
    tagline: "De um card a uma PR em rascunho, com agentes de modelos diferentes no Orca",
    description:
      "CLI que roda em cima da orquestração do Orca. Cada etapa (spec, build, revisão, aprovação) é um agente numa worktree própria, e quem revisa é de outra família de modelo que quem escreveu. O gate é um script lido do branch base, então o agente não consegue afrouxar o critério pra passar. Vem com duas fábricas, feature e bugfix, e um plugin com painel dentro do Orca.",
    stack: ["Node.js 24", "Orca", "Claude Code", "Codex", "Antigravity"],
    status: "ferramenta",
    links: [
      { label: "Abrir no Orca", href: "https://orca.dev/plugins/andrelucasrs.software-factory?catalog=community" },
      { label: "Página no orca.dev", href: "https://orca.dev/plugins/andrelucasrs/orca-software-factory-plugin" },
      { label: "Plugin no GitHub", href: "https://github.com/AndreLucasrs/orca-software-factory-plugin" },
      { label: "CLI no GitHub", href: "https://github.com/AndreLucasrs/shine-software-factory" },
      { label: "Pacote no Pi", href: "https://pi.dev/packages/shine-software-factory" },
      { label: "npm", href: "https://www.npmjs.com/package/shine-software-factory" },
    ],
  },
  {
    slug: "delivery-lens",
    name: "Delivery Lens",
    tagline: "O que um branch entregou, com o pedido do lado e os diagramas prontos",
    description:
      "Gera um report.html que abre offline a partir de dois commits do git: o card ao lado do diff, a arquitetura, o grafo de arquivos, as dependências, rotas de API, mudanças de banco, infra e CI. Um agente pode acrescentar fluxos, riscos e testes, sempre marcados como IA. Cada diagrama também sai como arquivo .excalidraw. Funciona com GitHub, GitLab, Azure DevOps, Bitbucket, Gitea ou git puro, pela CLI ou como plugin do Orca.",
    stack: ["Node.js 22", "git", "Excalidraw", "Orca"],
    status: "ferramenta",
    links: [
      { label: "Abrir no Orca", href: "https://orca.dev/plugins/andrelucasrs.delivery-lens?catalog=community" },
      { label: "Página no orca.dev", href: "https://orca.dev/plugins/AndreLucasrs/delivery-lens" },
      { label: "GitHub", href: "https://github.com/AndreLucasrs/delivery-lens" },
      { label: "Pacote no Pi", href: "https://pi.dev/packages/delivery-lens" },
      { label: "npm", href: "https://www.npmjs.com/package/delivery-lens" },
    ],
  },
  {
    slug: "aegis4j",
    name: "aegis4j",
    tagline: "Biblioteca JVM open-source pra colocar LLM em produção com guardrails, RAG e roteamento de modelo",
    description:
      "Lib pra Java, Kotlin, Clojure e Scala que fica na frente do LLM (Ollama, Anthropic, OpenAI e compatíveis). Traz guardrails determinísticos, skills com progressive disclosure, RAG via pgvector, roteamento de modelo por regras e cliente MCP embutido, sem puxar um framework agêntico pro seu projeto.",
    stack: ["Java 17+", "Gradle", "MCP", "pgvector"],
    status: "biblioteca",
    links: [{ label: "Repositório no GitHub", href: "https://github.com/AndreLucasrs/aegis4j" }],
  },
  {
    slug: "cronos",
    name: "Cronos",
    tagline: "App de cronograma de projetos que usa o aegis4j de ponta a ponta",
    description:
      "App de gestão de projetos e tarefas que usa cada pilar do aegis4j (guardrails, skills, RAG, roteamento de modelo, cliente MCP) em funcionalidades comuns do dia a dia. É onde eu testo a lib fora dos exemplos da documentação.",
    stack: ["Java 17+", "Javalin", "Ollama", "pgvector", "MCP"],
    status: "vitrine",
    links: [{ label: "Repositório no GitHub", href: "https://github.com/AndreLucasrs/cronos" }],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
