"use client";

import React from "react";
import Link from "next/link";
import { Hexagon, Triangle, Cog, ArrowRight, FileDown } from "lucide-react";
import { GroupUmbrellaSection } from "@/components/GroupUmbrellaSection";
import { assetPath } from "@/lib/assets";

const PILLARS = [
  {
    title: "Núcleo Hexagonal",
    subtitle: "Fixação e precisão dimensional",
    description:
      "O hexágono negativo central remete aos elementos de fixação mecânica de alta resistência. Representa controle metrológico severo, tolerâncias centesimais e rastreabilidade completa em cada componente entregue.",
    specs: ["Tolerância ±0,01 mm", "Controle metrológico", "Fixação de alta resistência"],
    icon: Hexagon,
  },
  {
    title: "Rotor Trilateral",
    subtitle: "Força motriz e rigidez estrutural",
    description:
      "Três vigas angulares entrelaçadas em simetria de 120° traduzem a rigidez indeformável de treliças pesadas e o torque de máquinas rotativas, refletindo nossa capacidade de operar em ambientes industriais severos.",
    specs: ["Estruturas pesadas", "Rigidez estrutural", "Ambientes severos"],
    icon: Triangle,
  },
  {
    title: "Engrenagem Industrial",
    subtitle: "Mecânica, transmissão e continuidade",
    description:
      "A engrenagem circular dentada em Azul-Ciano Técnico ancora a marca nos fundamentos da engenharia mecânica e eletromecânica: disponibilidade de ativos, paradas programadas e confiabilidade operacional.",
    specs: ["Transmissão de potência", "Disponibilidade de ativos", "Operação contínua"],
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
                Quem Somos
              </span>
              <h1 className="mt-2.5 font-display text-3xl font-extrabold tracking-[-0.02em] text-navy uppercase sm:text-4xl">
                Mais de 30 anos de engenharia pesada em ambientes severos
              </h1>
            </div>

            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                Sediada em <strong className="font-semibold text-navy">Araxá - MG</strong> e com
                atuação em todo o território nacional, a{" "}
                <strong className="font-semibold text-navy">Técnica Brasil - MG Industrial</strong>{" "}
                reúne mais de três décadas de experiência em fabricação pesada, paradas de planta
                e montagens industriais de alta complexidade.
              </p>
            </div>
          </div>

          {/* 3 Clean Institutional Cards */}
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="border border-line bg-white/95 p-7">
              <div className="font-tech text-xs font-semibold text-cyan-dark uppercase">
                Trajetória consolidada
              </div>
              <h2 className="mt-2.5 font-display text-lg font-extrabold text-navy uppercase">
                Experiência em operações críticas
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Histórico comprovado em refinarias, terminais portuários, mineração e siderurgia,
                com mais de 4.984 toneladas em spools e mais de 1 milhão de Homens-Hora executados.
              </p>
            </div>

            <div className="border border-line bg-white/95 p-7">
              <div className="font-tech text-xs font-semibold text-cyan-dark uppercase">
                Cultura técnica
              </div>
              <h2 className="mt-2.5 font-display text-lg font-extrabold text-navy uppercase">
                Rigor normativo de ponta a ponta
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Execução pautada por conformidade severa às normas ABNT, ASME, AWS, ISO e NRs,
                assegurando rastreabilidade de materiais, ensaios não destrutivos e Data Book.
              </p>
            </div>

            <div className="border border-line bg-white/95 p-7">
              <div className="font-tech text-xs font-semibold text-cyan-dark uppercase">
                Base estratégica
              </div>
              <h2 className="mt-2.5 font-display text-lg font-extrabold text-navy uppercase">
                Araxá - MG e cobertura nacional
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Matriz instalada na Vila Fertiza em Araxá - MG (TECNICA BRASIL MG - LTDA · CNPJ
                70.204.766/0001-73), com mobilização de equipes especializadas para qualquer polo
                industrial do Brasil.
              </p>
            </div>
          </div>

          {/* Mission & Vision Executive Strip */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="border border-line border-l-2 border-l-cyan-tech bg-white/95 p-7">
              <span className="font-tech text-xs font-semibold tracking-[0.14em] text-cyan-dark uppercase">
                Missão e Objetivos
              </span>
              <h2 className="mt-2 font-display text-lg font-extrabold text-navy uppercase">
                Excelência em engenharia, durabilidade e eficiência operacional
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Prover soluções duráveis em engenharia pesada, caldeiraria, materiais e equipamentos
                em PRFV, usinagem e manutenção industrial que resistam aos ambientes mais
                agressivos — como indústrias químicas, fertilizantes, mineração e siderurgia —
                mantendo padrões inegociáveis de segurança e qualidade.
              </p>
            </div>

            <div className="border border-line border-l-2 border-l-navy bg-white/95 p-7">
              <span className="font-tech text-xs font-semibold tracking-[0.14em] text-cyan-dark uppercase">
                Visão Institucional
              </span>
              <h2 className="mt-2 font-display text-lg font-extrabold text-navy uppercase">
                Referência nacional em engenharia pesada, PRFV e caldeiraria
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Consolidar o Grupo Técnica Brasil - MG como principal referência nacional em
                soluções integradas de engenharia — do projeto e cálculo estrutural à fabricação,
                montagem eletromecânica e paradas gerais com zero acidentes.
              </p>
            </div>
          </div>

          {/* Emblem Structural Pillars */}
          <div className="mt-16">
            <div className="max-w-2xl">
              <span className="font-tech text-xs font-semibold tracking-[0.14em] text-cyan-dark uppercase">
                Identidade e Propósito
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.02em] text-navy uppercase">
                Os três pilares do nosso emblema
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <article
                    key={pillar.title}
                    className="flex flex-col justify-between border border-line bg-white/95 p-7"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-tech text-xs font-semibold text-cyan-dark uppercase">
                          {pillar.subtitle}
                        </span>
                        <Icon strokeWidth={1.5} className="h-5 w-5 text-navy" />
                      </div>
                      <h3 className="mt-3 font-display text-lg font-extrabold text-navy uppercase">
                        {pillar.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                        {pillar.description}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-4">
                      {pillar.specs.map((spec) => (
                        <span
                          key={spec}
                          className="border border-line bg-surface-tech px-2.5 py-1 text-xs font-medium text-navy"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Umbrella Structure & 6 Dedicated Division Pages */}
      <GroupUmbrellaSection showLogoShowcase={true} />

      <div className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 border border-line bg-white/95 p-6 sm:flex-row sm:items-center">
            <div>
              <div className="font-tech text-xs font-semibold text-cyan-dark uppercase">
                Acervo técnico comprovado
              </div>
              <p className="mt-1 text-sm text-ink-muted">
                Conheça os histogramas reais de mão de obra e as fotos de campo das nossas obras.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={assetPath("/media/apresentacao-tecnica-brasil-mg.pdf")}
                download="Apresentacao-Tecnica-Brasil-MG-Industrial.pdf"
                className="inline-flex items-center gap-2 border border-line bg-surface-tech px-5 py-3 font-tech text-xs font-semibold tracking-[0.1em] text-navy uppercase transition-colors hover:border-navy"
              >
                <FileDown strokeWidth={1.5} className="h-4 w-4 text-cyan-dark" />
                <span>Baixar Apresentação (PDF)</span>
              </a>
              <Link
                href="/obras"
                className="inline-flex items-center gap-2 border border-navy bg-navy px-5 py-3 font-tech text-xs font-semibold tracking-[0.1em] text-white uppercase transition-colors hover:border-cyan-tech hover:bg-navy-muted"
              >
                <span>Ver Histórico de Obras</span>
                <ArrowRight strokeWidth={1.5} className="h-4 w-4 text-cyan-tech" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
