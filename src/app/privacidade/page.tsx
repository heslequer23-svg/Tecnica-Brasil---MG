import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ShieldCheck, Lock, FileCheck2, Mail, ArrowLeft } from "lucide-react";

const PAGE_URL = "https://heslequer23-svg.github.io/Tecnica-Brasil---MG/privacidade/";

export const metadata: Metadata = {
  title: "Política de Privacidade (LGPD)",
  description:
    "Política de Privacidade e Proteção de Dados Pessoais (LGPD — Lei nº 13.709/2018) da Técnica Brasil MG - Ltda (CNPJ 70.204.766/0001-73).",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    url: PAGE_URL,
    title: "Política de Privacidade (LGPD) | Técnica Brasil - MG Industrial",
  },
};

const SECTIONS = [
  {
    number: "01",
    title: "Identificação do Controlador",
    body: "A controladora dos dados pessoais tratados por meio deste portal é a TECNICA BRASIL MG - LTDA (nome fantasia Técnica Brasil - Manutenção Industrial), inscrita no CNPJ nº 70.204.766/0001-73, com sede na Travessa Santa Cruz, 1420 — Vila Fertiza, Araxá - MG, CEP 38.184-246.",
  },
  {
    number: "02",
    title: "Dados Coletados e Finalidade",
    body: "Coletamos exclusivamente os dados corporativos fornecidos voluntariamente pelo usuário ao solicitar uma cotação técnica ou entrar em contato: nome do responsável, empresa ou planta industrial, e-mail corporativo, telefone/WhatsApp, segmento, especialidade, descrição do escopo e eventuais desenhos ou memoriais técnicos (PDF, DWG, STEP, DXF, IGS ou ZIP). Esses dados destinam-se unicamente à análise de engenharia, orçamentação, comunicação comercial e cumprimento de obrigações legais ou contratuais.",
  },
  {
    number: "03",
    title: "Cookies e Tecnologias de Rastreamento",
    body: "Este portal institucional prioriza a privacidade por padrão (Privacy by Design) e não utiliza cookies de rastreamento publicitário, pixels de remarketing ou compartilhamento de dados de navegação com corretores de anúncios. Apenas preferências locais estritamente necessárias à acessibilidade (como redução de movimento) podem ser respeitadas pelo navegador.",
  },
  {
    number: "04",
    title: "Sigilo Técnico (NDA) e Segurança da Informação",
    body: "Projetos, desenhos técnicos, memoriais de cálculo e especificações comerciais enviados à nossa equipe são tratados sob sigilo profissional estrito, com acesso restrito aos engenheiros e especialistas envolvidos na análise da demanda. Não comercializamos nem cedemos dados pessoais ou documentos técnicos de clientes a terceiros.",
  },
  {
    number: "05",
    title: "Base Legal e Retenção",
    body: "O tratamento de dados ocorre com fundamento nos procedimentos preliminares relacionados a contrato ou solicitação do titular (art. 7º, V da LGPD), legítimo interesse comercial B2B (art. 7º, IX) e cumprimento de obrigação legal ou regulatória (art. 7º, II). Os registros são mantidos apenas pelo prazo necessário ao atendimento da solicitação, execução contratual ou exigência fiscal/técnica.",
  },
  {
    number: "06",
    title: "Direitos do Titular e Canal de Atendimento (Encarregado / DPO)",
    body: "Nos termos do art. 18 da Lei nº 13.709/2018 (LGPD), o titular pode solicitar a qualquer momento a confirmação da existência de tratamento, acesso aos dados, correção de informações incompletas ou desatualizadas, eliminação ou revogação de consentimento pelo canal oficial comercial@tecnicabrasilmg.com.br ou pelo telefone +55 (12) 98206-3230.",
  },
];

export default function PrivacidadePage() {
  return (
    <div className="bg-transparent py-14 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-line pb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-tech text-xs font-semibold text-ink-muted uppercase hover:text-navy"
          >
            <ArrowLeft strokeWidth={1.5} className="h-3.5 w-3.5 text-cyan-tech" />
            <span>Voltar ao Início</span>
          </Link>

          <div className="mt-6 flex items-center gap-2.5 text-cyan-dark">
            <ShieldCheck strokeWidth={1.5} className="h-4 w-4 text-cyan-tech" aria-hidden="true" />
            <span className="font-tech text-xs font-semibold tracking-[0.14em] uppercase">
              Conformidade LGPD · Lei nº 13.709/2018
            </span>
          </div>

          <h1 className="mt-2.5 font-display text-3xl font-extrabold tracking-[-0.02em] text-navy uppercase sm:text-4xl">
            Política de Privacidade e Proteção de Dados
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            Diretrizes de governança, sigilo técnico e tratamento de dados pessoais da{" "}
            <strong className="font-semibold text-navy">TECNICA BRASIL MG - LTDA</strong>{" "}
            (CNPJ 70.204.766/0001-73).
          </p>
        </div>

        {/* Highlights Strip */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="border border-line bg-white/95 p-4">
            <Lock strokeWidth={1.5} className="h-4 w-4 text-cyan-tech" aria-hidden="true" />
            <div className="mt-2 font-tech text-xs font-semibold text-navy uppercase">
              Sem cookies publicitários
            </div>
            <p className="mt-1 text-xs text-ink-muted">
              Navegação limpa sem rastreadores comerciais de terceiros.
            </p>
          </div>
          <div className="border border-line bg-white/95 p-4">
            <FileCheck2 strokeWidth={1.5} className="h-4 w-4 text-cyan-tech" aria-hidden="true" />
            <div className="mt-2 font-tech text-xs font-semibold text-navy uppercase">
              Sigilo técnico (NDA)
            </div>
            <p className="mt-1 text-xs text-ink-muted">
              Desenhos PDF, DWG e STEP protegidos sob confidencialidade.
            </p>
          </div>
          <div className="border border-line bg-white/95 p-4">
            <Mail strokeWidth={1.5} className="h-4 w-4 text-cyan-tech" aria-hidden="true" />
            <div className="mt-2 font-tech text-xs font-semibold text-navy uppercase">
              Canal direto do titular
            </div>
            <p className="mt-1 text-xs text-ink-muted">
              Atendimento via comercial@tecnicabrasilmg.com.br.
            </p>
          </div>
        </div>

        {/* Legal Clauses */}
        <div className="mt-8 space-y-5">
          {SECTIONS.map((sec) => (
            <section
              key={sec.number}
              className="border border-line bg-white/95 p-6 sm:p-7"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-tech text-xs font-semibold text-cyan-dark">
                  {sec.number}
                </span>
                <h2 className="font-display text-base font-extrabold text-navy uppercase">
                  {sec.title}
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">{sec.body}</p>
            </section>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border border-line bg-surface-tech px-6 py-4 text-xs text-ink-muted">
          <span>Última revisão: 2026 · Araxá - MG</span>
          <Link
            href="/termos"
            className="font-tech font-semibold text-navy uppercase hover:text-cyan-dark"
          >
            Ler Termos de Uso
          </Link>
        </div>
      </div>
    </div>
  );
}
