"use client";

import React from "react";
import Link from "next/link";
import { Hexagon, Triangle, Cog, ArrowRight, FileDown } from "lucide-react";
import { GroupUmbrellaSection } from "@/components/GroupUmbrellaSection";
import { assetPath } from "@/lib/assets";

const PILLARS = [
  {
    title: "Núcleo Hexagonal",
    subtitle: "Precisão dimensional",
    description:
      "Remete aos elementos de fixação mecânica de alta resistência, traduzindo controle metrológico severo (±0,01 mm) e rastreabilidade integral.",
    icon: Hexagon,
  },
  {
    title: "Rotor Trilateral",
    subtitle: "Rigidez estrutural",
    description:
      "Três vigas em simetria de 120° expressam a solidez de estruturas pesadas e a confiabilidade em ambientes industriais severos.",
    icon: Triangle,
  },
  {
    title: "Engrenagem Industrial",
    subtitle: "Continuidade operacional",
    description:
      "Ancora a marca nos fundamentos da engenharia mecânica e eletromecânica: disponibilidade de ativos e disciplina em paradas programadas.",
    icon: Cog,
  },
];

export default function QuemSomosPage() {
  return (
    <div className="bg-transparent">
      <section className="border-b border-line py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <span className="font-tech text-xs font-semibold tracking-[0.14em] text-cyan-dark uppercase">
                Quem Somos · Araxá - MG
              </span>
              <h1 className="mt-2.5 font-display text-3xl font-extrabold tracking-[-0.02em] text-navy uppercase sm:text-4xl">
                Mais de 30 anos de engenharia pesada em ambientes severos
              </h1>
            </div>

            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                Sediada na Vila Fertiza em <strong className="font-semibold text-navy">Araxá - MG</strong>{" "}
                (<strong className="font-semibold text-navy">TECNICA BRASIL MG - LTDA</strong> ·
                CNPJ 70.204.766/0001-73), atuamos em todo o território nacional em fabricação
                pesada, PRFV, usinagem, paradas gerais e montagens industriais.
              </p>
            </div>
          </div>

          {/* Mission & Vision Executive Strip */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="border border-line border-l-2 border-l-cyan-tech bg-white/95 p-7">
              <span className="font-tech text-xs font-semibold tracking-[0.14em] text-cyan-dark uppercase">
                Missão
              </span>
              <h2 className="mt-2 font-display text-lg font-extrabold text-navy uppercase">
                Durabilidade, rigor técnico e segurança operacional
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                Prover soluções duráveis em engenharia pesada, caldeiraria, PRFV, usinagem e
                manutenção industrial para plantas críticas — mantendo padrões inegociáveis de
                segurança, rastreabilidade e qualidade.
              </p>
            </div>

            <div className="border border-line border-l-2 border-l-navy bg-white/95 p-7">
              <span className="font-tech text-xs font-semibold tracking-[0.14em] text-cyan-dark uppercase">
                Visão Institucional
              </span>
              <h2 className="mt-2 font-display text-lg font-extrabold text-navy uppercase">
                Referência nacional em engenharia integrada
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                Consolidar o Grupo Técnica Brasil - MG como referência nacional do projeto e cálculo
                estrutural à fabricação, montagem eletromecânica e paradas gerais com meta de zero
                acidentes.
              </p>
            </div>
          </div>

          {/* Emblem Structural Pillars */}
          <div className="mt-14">
            <span className="font-tech text-xs font-semibold tracking-[0.14em] text-cyan-dark uppercase">
              Identidade e Propósito
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.02em] text-navy uppercase">
              Os três pilares do nosso emblema
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <article
                    key={pillar.title}
                    className="border border-line bg-white/95 p-6"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-tech text-xs font-semibold text-cyan-dark uppercase">
                        {pillar.subtitle}
                      </span>
                      <Icon strokeWidth={1.5} className="h-5 w-5 text-navy" />
                    </div>
                    <h3 className="mt-3 font-display text-base font-extrabold text-navy uppercase">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {pillar.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Institutional Organogram Video & Official Division Logos */}
      <GroupUmbrellaSection mode="institutional" />

      <div className="py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 border border-line bg-white/95 p-6 sm:flex-row sm:items-center">
            <div>
              <div className="font-tech text-xs font-semibold text-cyan-dark uppercase">
                Documentação Institucional
              </div>
              <p className="mt-1 text-sm text-ink-muted">
                Baixe nossa apresentação corporativa em PDF ou consulte o histórico real de obras.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={assetPath("/media/apresentacao-tecnica-brasil-mg.pdf")}
                download="Apresentacao-Tecnica-Brasil-MG-Industrial.pdf"
                className="inline-flex items-center gap-2 border border-line bg-surface-tech px-5 py-3 font-tech text-xs font-semibold tracking-[0.1em] text-navy uppercase transition-colors hover:border-navy"
              >
                <FileDown strokeWidth={1.5} className="h-4 w-4 text-cyan-dark" />
                <span>Apresentação (PDF)</span>
              </a>
              <Link
                href="/obras"
                className="inline-flex items-center gap-2 border border-navy bg-navy px-5 py-3 font-tech text-xs font-semibold tracking-[0.1em] text-white uppercase transition-colors hover:border-cyan-tech hover:bg-navy-muted"
              >
                <span>Ver Obras</span>
                <ArrowRight strokeWidth={1.5} className="h-4 w-4 text-cyan-tech" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
