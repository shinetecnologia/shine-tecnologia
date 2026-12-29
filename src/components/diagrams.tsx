import type { ReactNode } from "react";

/*
 * Diagramas dos posts, feitos em HTML/CSS (e não em imagem) pra seguir o tema
 * claro/escuro e quebrar em coluna no celular.
 */

function Figure({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <figure className="diagram not-prose">
      {children}
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function Box({
  title,
  who,
  note,
  tone = "default",
}: {
  title: string;
  who?: string;
  note?: string;
  tone?: "default" | "accent" | "muted";
}) {
  return (
    <div className={`d-box d-box-${tone}`}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
        <span className="d-title">{title}</span>
        {who && <span className="d-who">{who}</span>}
      </div>
      {note && <p className="d-note">{note}</p>}
    </div>
  );
}

function Down({ label }: { label?: string }) {
  return (
    <div className="d-down" aria-hidden="true">
      <span>↓</span>
      {label && <em>{label}</em>}
    </div>
  );
}

function Exit({ children }: { children: ReactNode }) {
  return <p className="d-exit">{children}</p>;
}

/* ---------- Software Factory ---------- */

export function FactoryFlow() {
  return (
    <Figure caption="Fábrica feature. Cada caixa é uma Task no kanban do Orca, com o agente daquele papel.">
      <Box title="Card" note="Texto ou arquivo, de qualquer tracker." tone="muted" />
      <Down />
      <Box title="Intake" who="Claude · só lê" note="Aceita, rejeita ou pede o que falta. Marca se toca UI ou segurança." />
      <Exit>NEEDS_INFO → o job para e espera você completar o card</Exit>
      <Down />
      <Box title="Spec" who="Claude · só lê" note="Escreve spec.md com o que vai ser feito e como testar." />
      <Down />
      <div className="d-loop">
        <span className="d-loop-label">até 3 rodadas</span>
        <Box title="Build" who="Codex · escreve" note="Único papel com permissão de escrita." tone="accent" />
        <Down />
        <Box title="Gate" who="script do branch base" note="Lint, tipos, testes, build, segredos, caminhos protegidos." />
        <Down />
        <Box title="Review" who="Antigravity · só lê" note="Código sempre. Segurança e UX só se o intake marcou." />
        <Exit>CHANGES → volta pro Build com os apontamentos</Exit>
      </div>
      <Down />
      <Box title="Aprovação" who="Claude · só lê" note="Aprova ou escala. Escalou, a decisão vira um gate no Orca pra você responder." />
      <Down />
      <Box title="PR em rascunho + relatório" note="Só abre a PR com --open-pr. O relatório visual vem do Delivery Lens." tone="muted" />
    </Figure>
  );
}

export function FactoryModels() {
  const cols = [
    { family: "Anthropic", agent: "Claude", roles: ["intake", "spec", "aprovação", "narrador do relatório"] },
    { family: "OpenAI", agent: "Codex", roles: ["build (escreve código)", "reprodução do bug (só arquivos de teste)"] },
    { family: "Google", agent: "Antigravity", roles: ["revisão de código", "revisão de segurança", "revisão de UX"] },
  ];
  return (
    <Figure caption="Configuração padrão. Qualquer papel troca com --agent builder=claude, por exemplo.">
      <div className="grid gap-3 sm:grid-cols-3">
        {cols.map((c) => (
          <div key={c.family} className="d-box">
            <span className="d-who">{c.family}</span>
            <p className="d-title mt-1">{c.agent}</p>
            <ul className="d-list">
              {c.roles.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Figure>
  );
}

export function FactoryGate() {
  return (
    <Figure caption="O gate roda a cópia do base. Mexer em factory/ no branch do job reprova o próprio job.">
      <div className="grid items-stretch gap-3 sm:grid-cols-[1fr_8rem_1fr]">
        <div className="d-box">
          <span className="d-who">branch base (main)</span>
          <p className="d-title mt-1">factory/checks.sh</p>
          <p className="d-title">factory/factory.conf</p>
          <p className="d-note">Você revisa e faz commit uma vez.</p>
        </div>
        <div className="d-side" aria-hidden="true">
          <code>git show main:factory/checks.sh</code>
          <span>→</span>
        </div>
        <div className="d-box d-box-accent">
          <span className="d-who">worktree do job (factory/&lt;id&gt;)</span>
          <p className="d-title mt-1">roda o script do base</p>
          <ul className="d-list">
            <li>diff tocou em factory/ → reprova</li>
            <li>segredo no diff → reprova</li>
            <li>sem testes no repo → reprova</li>
          </ul>
        </div>
      </div>
    </Figure>
  );
}

export function RegressionCheck() {
  return (
    <Figure caption="Na fábrica de bugfix, o gate roda o teste novo nos dois lados. Não depende do agente dizer a verdade.">
      <div className="d-table">
        <div />
        <div className="d-who">no base</div>
        <div className="d-who">no branch do job</div>
        <div className="d-title">teste novo</div>
        <div className="d-cell">tem que falhar ✗</div>
        <div className="d-cell d-cell-ok">tem que passar ✓</div>
      </div>
    </Figure>
  );
}

/* ---------- OpenBot + gateway ---------- */

export function GatewayDiagram() {
  return (
    <Figure caption="O OpenBot só enxerga o gateway. Os MCPs ficam numa rede que ele não alcança.">
      <div className="flex flex-col">
        <div className="d-box d-box-muted">
          <p className="d-title">OpenBot</p>
          <p className="d-note">Agente + modelo (Claude Code, Codex…). Você fala pelo app ou pela Alexa.</p>
        </div>
        <Down label="só enxerga o gateway" />
        <div className="d-box d-box-accent">
          <p className="d-title">mcp-gateway</p>
          <span className="d-who">policy.toml</span>
          <ul className="d-list sm:columns-2">
            <li>nega o que não está listado</li>
            <li>limita argumentos e chamadas por minuto</li>
            <li>escrita espera sua aprovação</li>
            <li>mascara CPF, CNPJ, cartão e tokens</li>
            <li>avisa ou bloqueia prompt injection</li>
            <li>grava auditoria</li>
          </ul>
        </div>
        <Down label="rede interna, sem acesso do OpenBot" />
        <div className="grid gap-2 sm:grid-cols-2">
          <Box title="Bancos" who="só leitura" />
          <Box title="E-mail" who="só leitura" />
          <Box title="Agenda e Drive" who="escreve numa planilha" />
          <Box title="Casa" who="comando com aprovação" />
        </div>
      </div>
    </Figure>
  );
}

export function GatewayCallFlow() {
  const steps: { title: string; alt?: string }[] = [
    { title: "O token é o do gateway?", alt: "não: recusa" },
    { title: "A ferramenta está no policy.toml?", alt: "não: recusa" },
    { title: "Argumentos e limite por minuto dentro da regra?", alt: "não: recusa" },
    { title: "É escrita? Fica parada até você aprovar numa página que o OpenBot não alcança", alt: "sem resposta em 30 min, expira" },
    { title: "Chama o MCP" },
    { title: "Mascara dados sensíveis e procura texto com cara de prompt injection", alt: "achou injection e há escrita liberada: bloqueia" },
    { title: "Grava a auditoria (só metadados) e devolve pra IA" },
  ];
  return (
    <Figure caption="O que acontece em cada chamada de ferramenta, na ordem do gateway.py.">
      <ol className="d-steps">
        {steps.map((s, i) => (
          <li key={s.title}>
            <span className="d-num">{i + 1}</span>
            <span>
              {s.title}
              {s.alt && <em className="d-no"> · {s.alt}</em>}
            </span>
          </li>
        ))}
      </ol>
    </Figure>
  );
}

/* ---------- Delivery Lens ---------- */

export function LensFlow() {
  return (
    <Figure caption="Linha cheia: sempre roda. Tracejado: opcional.">
      <div className="grid gap-2 sm:grid-cols-2">
        <Box title="git base..head" who="obrigatório" note="Qualquer provedor, ou git puro." />
        <Box title="Metadados da PR" who="opcional" note="Título, autor, card e CI, via gh, glab, az, tea ou REST." tone="muted" />
      </div>
      <Down />
      <Box title="extract" who="determinístico" note="Mesma entrada, mesma saída. Gera extraction.json." />
      <Down />
      <div className="grid gap-2 sm:grid-cols-[1fr_1.4fr]">
        <Box title="narrative.json" who="opcional · agente" note="Fluxos, riscos e testes. Passa pelo delivery-lens validate." tone="muted" />
        <Box title="render" note="Junta os fatos, a narrativa e, se houver, o job da fábrica." tone="accent" />
      </div>
      <Down />
      <div className="grid gap-2 sm:grid-cols-2">
        <Box title="report.html" note="CSS, JS e SVG embutidos. Abre offline, no claro e no escuro." />
        <Box title="diagrams/*.excalidraw" note="Um arquivo por diagrama, editável no Excalidraw." />
      </div>
    </Figure>
  );
}

export function LensSources() {
  const extracted = [
    "arquivos, módulos e grafo de imports",
    "dependências e tipo de bump",
    "rotas de API adicionadas e removidas",
    "modelos, migrations e entidades de banco",
    "Dockerfile, compose, Terraform, Kubernetes",
    "jobs de CI",
    "config (de .env, só o nome das variáveis)",
  ];
  const inferred = ["fluxos de sequência", "fluxogramas", "lacunas", "riscos", "testes sugeridos"];
  return (
    <Figure caption="O relatório marca cada seção com a origem, pra você saber no que confiar sem conferir.">
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="d-box">
          <span className="d-who">extraído do git</span>
          <ul className="d-list">
            {extracted.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        <div className="d-box d-box-muted">
          <span className="d-who">escrito por agente · marcado IA</span>
          <ul className="d-list">
            {inferred.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </div>
    </Figure>
  );
}

export const diagramComponents = {
  LensFlow,
  LensSources,
  FactoryFlow,
  FactoryModels,
  FactoryGate,
  RegressionCheck,
  GatewayDiagram,
  GatewayCallFlow,
};
