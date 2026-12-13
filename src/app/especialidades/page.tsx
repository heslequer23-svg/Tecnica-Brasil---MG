"use client";

import React from "react";
import Link from "next/link";
import { Crosshair, Flame, Wrench, Cpu, ArrowUpRight, ArrowRight } from "lucide-react";

const SPECIALTIES = [
  {
    divisionSlug: "mecanica",
    title: "Usinagem",
    fullLabel: "MOD-01 // USINAGEM",
    cnae: "CNAE 25.39-0-01 · 25.39-0-02",
    description:
      "Fabricação e recuperação de componentes mecânicos complexos com controle dimensional rigoroso, tornearia pesada, fresamento e revestimento metálico.",
    specs: [
      { label: "Tolerância", value: "±0,01 mm sob controle metrológico" },
      { label: "Processos", value: "Tornearia, fresamento, mandrilhamento e revestimento" },
      { label: "Entrega", value: "Relatório dimensional certificado por peça" },
    ],
    icon: Crosshair,
  },
  {
    divisionSlug: "industrial",
    title: "Caldeiraria",
    fullLabel: "MOD-02 // CALDEIRARIA",
    cnae: "CNAE 25.13-6-00 · 33.11-2-00",
    description:
      "Estruturas metálicas pesadas, spools industriais, vasos, dutos, tanques e conjuntos soldados executados sob normas técnicas e inspeção qualificada.",
    specs: [
      { label: "Normas", value: "ASME Sec. VIII · AWS D1.1 · ABNT NBR 8800" },
      { label: "Escopo", value: "Spools, vasos, tanques, dutos e estruturas pesadas" },
      { label: "Qualidade", value: "Ensaios Não Destrutivos (END) e Data Book" },
    ],
    icon: Flame,
  },
  {
    divisionSlug: "manutencao",
    title: "Manutenção Industrial",
    fullLabel: "MOD-03 // MANUTENÇÃO INDUSTRIAL",
    cnae: "CNAE 33.14-7-04 · 78.20-5-00",
    description:
      "Paradas programadas, manutenção preventiva, preditiva e corretiva para máxima disponibilidade operacional de ativos, compressores e linhas críticas.",
    specs: [
      { label: "Regime", value: "Paradas programadas e suporte contínuo em planta" },
      { label: "Ativos", value: "Mecânica pesada, compressores, tanques e caldeiras" },
      { label: "Equipes", value: "Profissionais habilitados em todas as NRs" },
    ],
    icon: Wrench,
  },
  {
    divisionSlug: "eletrica",
    title: "Montagens Eletromecânicas",
    fullLabel: "MOD-04 // MONTAGENS ELETROMECÂNICAS",
    cnae: "CNAE 33.21-0-00 · 43.21-5-00",
    description:
      "Instalação, alinhamento de precisão e comissionamento de equipamentos, linhas industriais, infraestrutura elétrica e sistemas eletromecânicos integrados.",
    specs: [
      { label: "Implantação", value: "Montagem mecânica, elétrica e alinhamento" },
      { label: "Segurança", value: "Conformidade NR-10, NR-12, NR-18, NR-33 e NR-35" },
      { label: "Entrega", value: "Testes integrados e comissionamento assistido" },
    ],
    icon: Cpu,
  },
];

export default function EspecialidadesPage() {
  return (
    <div className="bg-transparent py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-line pb-10 lg:flex-row lg:items-end">
          <div>
            <span className="font-tech text-xs font-semibold tracking-[0.14em] text-cyan-dark uppercase">
              Especialidades
            </span>
            <h1 className="mt-2.5 font-display text-3xl font-extrabold tracking-[-0.02em] text-navy uppercase sm:text-4xl">
              Soluções técnicas de engenharia pesada
            </h1>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-ink-muted">
            Quatro especialidades integradas para fabricação, recuperação, montagem e manutenção de
            ativos industriais sob especificações rigorosas.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SPECIALTIES.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="group flex flex-col justify-between border border-line bg-white/95 p-6 transition-colors hover:border-navy"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-line pb-4">
                    <span className="font-tech text-[11px] font-semibold text-cyan-dark uppercase">
                      {item.cnae}
                    </span>
                    <Icon
                      strokeWidth={1.5}
                      className="h-5 w-5 text-navy transition-colors group-hover:text-cyan-tech"
                    />
                  </div>

                  <h2 className="mt-5 font-display text-lg font-extrabold tracking-tight text-navy uppercase">
                    {item.title}
                  </h2>

                  <p className="mt-3 text-xs leading-relaxed text-ink-muted">{item.description}</p>

                  <dl className="mt-5 divide-y divide-line border-t border-b border-line">
                    {item.specs.map((spec) => (
                      <div key={spec.label} className="py-2.5">
                        <dt className="font-tech text-[10px] font-semibold tracking-[0.08em] text-ink-muted uppercase">
                          {spec.label}
                        </dt>
                        <dd className="mt-0.5 text-xs font-medium text-navy">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="mt-6 flex flex-col gap-2">
                  <Link
                    href={`/divisoes/${item.divisionSlug}`}
                    className="inline-flex items-center justify-between border border-line bg-surface-tech px-3.5 py-2.5 font-tech text-[11px] font-semibold text-navy uppercase transition-colors hover:border-navy"
                  >
                    <span>Ver unidade dedicada</span>
                    <ArrowUpRight strokeWidth={1.5} className="h-3.5 w-3.5 text-cyan-tech" />
                  </Link>
                  <Link
                    href={`/contato?especialidade=${encodeURIComponent(item.fullLabel)}`}
                    className="inline-flex items-center justify-between px-1 pt-1 font-tech text-[11px] font-semibold text-cyan-dark uppercase hover:text-navy"
                  >
                    <span>Solicitar cotação</span>
                    <ArrowRight strokeWidth={1.5} className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border border-line bg-white/95 p-6 sm:flex-row sm:items-center">
          <div>
            <div className="font-tech text-xs font-semibold text-cyan-dark uppercase">
              Setores e Conformidade
            </div>
            <p className="mt-1 text-sm text-ink-muted">
              Veja os seis grandes segmentos industriais atendidos e nossa matriz de certificações.
            </p>
          </div>
          <Link
            href="/setores"
            className="inline-flex items-center gap-2 border border-navy bg-navy px-5 py-3 font-tech text-xs font-semibold tracking-[0.1em] text-white uppercase transition-colors hover:border-cyan-tech hover:bg-navy-muted"
          >
            <span>Ver Setores e Conformidade</span>
            <ArrowRight strokeWidth={1.5} className="h-4 w-4 text-cyan-tech" />
          </Link>
        </div>
      </div>
    </div>
  );
}
