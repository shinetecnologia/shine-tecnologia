import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Janus",
  description:
    "Assistente pessoal com tarefas, lembretes, agenda, chat com IA e transcrição de reunião. Roda no seu navegador ou no seu próprio servidor, sem conta e sem mandar seus dados pra lugar nenhum.",
};

const FEATURES = [
  {
    title: "Tarefas & lembretes",
    body: "Ficam em chrome.storage.local, sem servidor no meio. O lembrete dispara uma notificação do sistema na hora marcada.",
  },
  {
    title: "Agenda",
    body: "Cria eventos e importa ou exporta .ics, então funciona com qualquer calendário que leia esse formato.",
  },
  {
    title: "Chat com IA",
    body: "Três motores à escolha: seu Ollama local, um modelo rodando 100% dentro do navegador (WebLLM) ou o seu próprio orquestrador.",
  },
  {
    title: "Reunião",
    body: "Grava, transcreve (local ou no seu servidor), resume e manda a nota direto pro seu Obsidian.",
  },
  {
    title: "Notion & Obsidian",
    body: "Usa a conta que você já tem. A extensão fala direto com o seu vault ou workspace, sem passar por mim.",
  },
  {
    title: "Pomodoro & jogos",
    body: "O Pomodoro continua contando com o popup fechado. Tem também Trio, Tetris e Sonic Wings pra pausa.",
  },
];

export default function JanusPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <section className="relative">
        <div className="glow-behind" aria-hidden="true" />
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/janus/icon.svg" alt="" width={40} height={40} className="rounded-xl" />
          <p
            className="font-mono-label text-sm uppercase tracking-widest"
            style={{ color: "var(--accent)" }}
          >
            projeto pessoal
          </p>
        </div>
        <h1 className="mt-4 text-4xl font-medium leading-tight sm:text-5xl">
          Janus
        </h1>
        <p
          className="mt-6 max-w-xl text-lg leading-relaxed"
          style={{ color: "var(--muted)" }}
        >
          Um assistente pessoal com tarefas, lembretes, agenda, chat com IA
          e transcrição de reunião, que roda no seu navegador ou no seu
          próprio servidor. Não tem conta pra criar e nenhum dado seu passa
          pela minha infraestrutura: ou fica na sua máquina, ou vai direto
          pro serviço que você configurou (seu Ollama, seu Notion, seu
          Obsidian).
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="mailto:contato@shinetecnologia.com.br?subject=Janus%3A%20avise-me%20quando%20sair"
            className="rounded-full px-5 py-2.5 text-sm font-medium transition"
            style={{ background: "var(--accent)", color: "var(--accent-fg)" }}
          >
            Avise-me quando sair
          </a>
        </div>
        <p className="mt-3 text-sm" style={{ color: "var(--muted)" }}>
          Ainda não dá pra instalar. Está em preparação pra Chrome Web
          Store, AMO (Firefox) e Microsoft Edge Add-ons. Vai ser grátis, sem
          conta, e roda inteiro no seu navegador.
        </p>
      </section>

      <section className="border-t py-16" style={{ borderColor: "var(--border)" }}>
        <h2 className="text-2xl font-medium">O que ele faz</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {FEATURES.map((f) => (
            <div key={f.title} className="card-line flex flex-col py-1 pl-5">
              <h3 className="text-lg font-medium">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                {f.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t py-16" style={{ borderColor: "var(--border)" }}>
        <h2 className="text-2xl font-medium">Duas formas de usar</h2>
        <div className="prose-shine mt-6">
          <p>
            <strong>Extensão de navegador.</strong> Não precisa de backend.
            Tarefas, lembretes, chat, agenda, reunião e jogos funcionam só
            com a extensão instalada. Se você configurar Ollama, Notion ou
            Obsidian, a conexão sai do seu navegador direto pro serviço, sem
            passar por servidor meu. Ainda não está nas lojas (Chrome,
            Firefox, Edge).
          </p>
          <p>
            <strong>App web / PWA.</strong> Mesma interface, como página
            instalável. Chat, Reunião, Tarefas, Lembretes, Agenda e os jogos
            também funcionam sem backend (modos &quot;Navegador&quot; ou
            &quot;Ollama direto&quot;, na tela Conectar). Pra ligar Notion ou
            Obsidian, ou usar o modo &quot;Orquestrador&quot; completo, você
            precisa subir o backend self-hosted. O projeto ainda está em
            desenvolvimento; me chama em{" "}
            <a href="mailto:contato@shinetecnologia.com.br">
              contato@shinetecnologia.com.br
            </a>{" "}
            se quiser testar antes do lançamento público.
          </p>
        </div>
      </section>

      <section
        id="privacidade"
        className="border-t py-16"
        style={{ borderColor: "var(--border)" }}
      >
        <h2 className="text-2xl font-medium">Política de privacidade</h2>
        <div className="prose-shine mt-6">
          <p>
            <strong>Resumo:</strong> eu (André Lucas) não coleto,
            não vejo, não armazeno e não recebo dado de quem usa o Janus, nem
            na extensão nem no app web. Não tem conta, analytics nem
            telemetria.
          </p>
          <h3>O que é guardado, e onde</h3>
          <ul>
            <li>
              Tarefas, lembretes e eventos de agenda ficam em{" "}
              <code>chrome.storage.local</code> (extensão) ou no seu próprio
              navegador ou servidor (app web), e não saem de lá.
            </li>
            <li>
              Se você conecta Ollama, Notion ou Obsidian, a extensão fala
              diretamente do seu navegador com o endereço que você mesmo
              configurou. Eu não tenho acesso a essa credencial nem ao
              tráfego. Ela fica salva localmente no seu navegador.
            </li>
            <li>
              Transcrição de áudio (Reunião) pode rodar 100% local no seu
              navegador (Whisper via WebAssembly) ou, se você escolher, no
              seu próprio orquestrador self-hosted. Nunca num servidor meu.
            </li>
          </ul>
          <h3>Por que cada permissão da extensão existe</h3>
          <ul>
            <li>
              <code>storage</code>: guardar tarefas, lembretes e
              configurações localmente.
            </li>
            <li>
              <code>alarms</code>: contar o Pomodoro e disparar lembretes
              mesmo com o popup fechado.
            </li>
            <li>
              <code>notifications</code>: avisar quando um lembrete ou o
              Pomodoro termina.
            </li>
            <li>
              <code>host_permissions</code> (Ollama/Notion/Obsidian): só são
              usadas pros endereços que você mesmo autoriza em Opções; sem
              configurar nada, a extensão não acessa nenhum host externo.
            </li>
          </ul>
          <h3>Contato</h3>
          <p>
            Dúvida, pedido de remoção de dados (não há o que remover,
            porque não guardo nada) ou qualquer outra coisa:{" "}
            <a href="mailto:contato@shinetecnologia.com.br">
              contato@shinetecnologia.com.br
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
