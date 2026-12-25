import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { Scale, ArrowLeft } from "lucide-react";

const PAGE_URL = "https://heslequer23-svg.github.io/Tecnica-Brasil---MG/termos/";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description:
    "Termos de Uso, propriedade intelectual e condições institucionais do portal da Técnica Brasil MG - Ltda (CNPJ 70.204.766/0001-73).",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    url: PAGE_URL,
    title: "Termos de Uso | Técnica Brasil - MG Industrial",
  },
};

const CLAUSES = [
  {
    number: "01",
    title: "Aceitação e Finalidade Institucional",
    body: "Ao acessar o portal institucional da TECNICA BRASIL MG - LTDA (CNPJ 70.204.766/0001-73), o usuário concorda com estes Termos de Uso. Este ambiente destina-se à apresentação das unidades de negócio, especialidades técnicas, normas atendidas, histórico de obras e canais oficiais de cotação B2B.",
  },
  {
    number: "02",
    title: "Caráter Informativo e Propostas Formais",
    body: "As informações técnicas, normas, faixas de procedimentos (RQPS/EPS) e capacidades operacionais divulgadas têm caráter institucional de referência. Escopos, prazos, tolerâncias, valores e responsabilidades técnicas (incluindo emissão de ART conforme Resolução CONFEA nº 1.137/2023) são formalizados exclusivamente mediante proposta comercial assinada e contrato específico entre as partes.",
  },
  {
    number: "03",
    title: "Propriedade Intelectual",
    body: "O nome empresarial, a assinatura visual Técnica Brasil - MG Industrial, o emblema da engrenagem com rotor trilateral e núcleo hexagonal, textos técnicos, tabelas, fotografias de obras e código-fonte deste portal são de titularidade exclusiva da TECNICA BRASIL MG - LTDA, sendo vedada a reprodução, distribuição ou uso comercial não autorizado.",
  },
  {
    number: "04",
    title: "Envio de Desenhos e Documentação Técnica",
    body: "O usuário que encaminhar projetos, memoriais ou desenhos técnicos (PDF, DWG, STEP ou equivalentes) pelos canais de contato declara possuir autorização legítima para o compartilhamento com finalidade de análise e orçamentação, comprometendo-se a Técnica Brasil - MG a manter sigilo estrito sobre o material recebido.",
  },
  {
    number: "05",
    title: "Links Externos e Disponibilidade",
    body: "O portal disponibiliza atalhos diretos para aplicativos de comunicação externa (como WhatsApp e cliente de e-mail) para agilidade no atendimento B2B. Embora mantenhamos monitoramento contínuo de disponibilidade e segurança, não nos responsabilizamos por eventuais indisponibilidades de serviços de terceiros.",
  },
  {
    number: "06",
    title: "Legislação Aplicável e Foro",
    body: "Estes Termos são regidos pelas leis da República Federativa do Brasil. Para dirimir eventuais controvérsias decorrentes do uso deste portal, fica eleito o foro da comarca de Araxá - MG, com renúncia expressa a qualquer outro, por mais privilegiado que seja.",
  },
];

export default function TermosPage() {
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
            <Scale strokeWidth={1.5} className="h-4 w-4 text-cyan-tech" aria-hidden="true" />
            <span className="font-tech text-xs font-semibold tracking-[0.14em] uppercase">
              Condições Institucionais · B2B
            </span>
          </div>

          <h1 className="mt-2.5 font-display text-3xl font-extrabold tracking-[-0.02em] text-navy uppercase sm:text-4xl">
            Termos de Uso
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            Regras de acesso, propriedade intelectual e utilização dos canais técnicos da{" "}
            <strong className="font-semibold text-navy">TECNICA BRASIL MG - LTDA</strong>{" "}
            (CNPJ 70.204.766/0001-73).
          </p>
        </div>

        <div className="mt-8 space-y-5">
          {CLAUSES.map((clause) => (
            <section
              key={clause.number}
              className="border border-line bg-white/95 p-6 sm:p-7"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-tech text-xs font-semibold text-cyan-dark">
                  {clause.number}
                </span>
                <h2 className="font-display text-base font-extrabold text-navy uppercase">
                  {clause.title}
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">{clause.body}</p>
            </section>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border border-line bg-surface-tech px-6 py-4 text-xs text-ink-muted">
          <span>Foro: Comarca de Araxá - MG · Brasil</span>
          <Link
            href="/privacidade"
            className="font-tech font-semibold text-navy uppercase hover:text-cyan-dark"
          >
            Ler Política de Privacidade (LGPD)
          </Link>
        </div>
      </div>
    </div>
  );
}
