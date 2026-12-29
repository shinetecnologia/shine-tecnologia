import type { Metadata } from "next";

export const metadata: Metadata = { title: "Sobre" };

export default function SobrePage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-medium">Sobre</h1>

      <div className="prose-shine mt-8">
        <p>
          Sou o André Lucas, engenheiro de software sênior no Mercado Livre.
          Antes trabalhei com pagamentos no PicPay e na TQI/PagSeguro.
          Currículo completo e trajetória de carreira ficam no meu{" "}
          <a
            href="https://andrelucasrs.github.io/"
            target="_blank"
            rel="noreferrer"
          >
            portfólio
          </a>
          .
        </p>
        <p>
          Aqui junto o que construo por conta própria: o Janus, um assistente
          pessoal que roda no navegador sem mandar seus dados pra lugar
          nenhum; a Software Factory, que leva um card até uma PR em rascunho
          usando agentes no Orca; o Delivery Lens, que mostra num relatório o
          que um branch entregou; e o aegis4j, uma biblioteca open-source pra
          usar IA generativa na JVM, junto com o Cronos, o app onde eu testo a
          lib.
        </p>
        <h2>Como trabalho</h2>
        <ul>
          <li>
            Entendo o problema antes de escolher a stack. A arquitetura vem
            depois.
          </li>
          <li>
            Escrevo o código que o problema de hoje pede, sem preparar
            terreno pra um problema hipotético.
          </li>
          <li>
            Quando decido algo de infra ou arquitetura, escrevo o motivo
            junto: o que escolhi, por quê, e o que descartei no caminho.
          </li>
        </ul>
        <h2>Contato</h2>
        <p>
          <a href="mailto:contato@shinetecnologia.com.br">
            contato@shinetecnologia.com.br
          </a>{" "}
          ou pelo{" "}
          <a href="https://github.com/AndreLucasrs" target="_blank" rel="noreferrer">
            GitHub
          </a>
          .
        </p>
      </div>
    </main>
  );
}
