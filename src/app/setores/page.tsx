"use client";

import React from "react";
import Link from "next/link";
import {
  Mountain,
  Factory,
  Layers,
  Zap,
  Cylinder,
  Cog,
  ShieldCheck,
  FileCheck2,
  Gauge,
  HardHat,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";
import { assetPath } from "@/lib/assets";
import { QualityMatrixSection } from "@/components/QualityMatrixSection";
import { SAFETY_PILLARS } from "@/data/qualityMatrix";

const SECTORS = [
  {
    name: "Mineração",
    scope:
      "Caldeiraria pesada, chutes, britagem, correias transportadoras, usinagem e manutenção em paradas de planta.",
    icon: Mountain,
  },
  {
    name: "Siderurgia",
    scope:
      "Estruturas metálicas de alta carga, pontes rolantes, conjuntos térmicos, soldagem qualificada e recuperação mecânica.",
    icon: Factory,
  },
  {
    name: "Papel e Celulose",
    scope:
      "Tubulações industriais, tanques, digestores, caldeiras de recuperação e paradas programadas multidisciplinares.",
    icon: Layers,
  },
  {
    name: "Energia",
    scope:
      "Montagens eletromecânicas, alinhamento de conjuntos rotativos, subestações industriais e infraestrutura pesada.",
    icon: Zap,
  },
  {
    name: "Petroquímica",
    scope:
      "Spools em aço carbono, liga e inox, vasos de pressão, controle rigoroso de soldagem ASME/AWS e ensaios não destrutivos.",
    icon: Cylinder,
  },
  {
    name: "Indústria em Geral",
    scope:
      "Química, fertilizantes (PRFV, PEAD e ligas especiais), cimento e manufatura pesada com soluções sob medida de fabricação e manutenção contínua.",
    icon: Cog,
  },
];

const COMPLIANCE_STANDARDS = [
  {
    code: "ASME Sec. IX (BPVC ed. 2025)",
    area: "Qualificação de procedimentos e profissionais de soldagem, brasagem e fusão plástica (vigência obrigatória desde jan/2026)",
  },
  {
    code: "ASME Sec. VIII · ASME B31",
    area: "Códigos de construção para vasos de pressão e tubulações industriais de processo",
  },
  {
    code: "AWS D1.1 · ABNT NBR 8800",
    area: "Soldagem estrutural, estruturas metálicas de grande porte e compósitos (PRFV)",
  },
  {
    code: "ABNT NBR 6123:2023 · FEA",
    area: "Ações de vento, memórias de cálculo estrutural (ELU/ELS) e quadro de reações nas bases",
  },
  {
    code: "ISO 9001",
    area: "Gestão da Qualidade, rastreabilidade de materiais e Data Book completo",
  },
  {
    code: "NR-10 · NR-12 · NR-13",
    area: "Segurança Elétrica, Máquinas, Caldeiras e Vasos de Pressão",
  },
  {
    code: "NR-18 · NR-33 · NR-35",
    area: "Montagem Industrial, Espaço Confinado e Trabalho em Altura",
  },
  {
    code: "CONFEA 1.137/2023 · END",
    area: "Emissão de ART (CREA-MG), testes e análises técnicas (CNAE 71.20-1-00)",
  },
];

const QUALITY_PILLARS = [
  {
    icon: ShieldCheck,
    metric: "100%",
    title: "Conformidade por segmento",
    detail:
      "Atendimento integral às exigências normativas, auditorias de segurança e padrões de grandes contratantes.",
  },
  {
    icon: Gauge,
    metric: "±0,01 mm",
    title: "Controle metrológico",
    detail:
      "Inspeção dimensional calibrada, testes e análises técnicas documentadas em Data Book completo.",
  },
  {
    icon: HardHat,
    metric: "Segurança",
    title: "Cultura de zero desvios",
    detail: "Equipes habilitadas em todas as NRs críticas com APR rigorosa em campo e oficina.",
  },
  {
    icon: FileCheck2,
    metric: "CREA-MG",
    title: "Responsabilidade técnica",
    detail:
      "Engenharia registrada, emissão de ART, procedimentos qualificados e rastreabilidade total de materiais.",
  },
];

export default function SetoresPage() {
  return (
    <div className="bg-navy/55 py-14 text-white lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-10 lg:flex-row lg:items-end">
          <div>
            <span className="font-tech text-xs font-semibold tracking-[0.14em] text-cyan-tech uppercase">
              Segmentos e Conformidade
            </span>
            <h1 className="mt-2.5 font-display text-3xl font-extrabold tracking-[-0.02em] text-white uppercase sm:text-4xl">
              Setores atendidos e qualidade certificada
            </h1>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-slate-300">
            Atuação consolidada nos seis grandes pilares da indústria pesada brasileira, com
            atendimento integral às certificações e normas técnicas de cada ramo.
          </p>
        </div>

        {/* 6 Industrial Sectors Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SECTORS.map((sector) => {
            const Icon = sector.icon;
            return (
              <article
                key={sector.name}
                className="group flex flex-col justify-between border border-white/15 bg-navy-deep/85 p-6 transition-colors hover:border-cyan-tech"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-lg font-extrabold text-white uppercase">
                      {sector.name}
                    </h2>
                    <Icon
                      strokeWidth={1.5}
                      className="h-5 w-5 text-cyan-tech"
                    />
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-slate-300">{sector.scope}</p>
                </div>

                <div className="mt-5 border-t border-white/10 pt-3.5">
                  <Link
                    href={`/contato?segmento=${encodeURIComponent(sector.name)}`}
                    className="inline-flex items-center gap-1.5 font-tech text-xs font-semibold text-slate-200 uppercase transition-colors hover:text-cyan-tech"
                  >
                    <span>Cotar neste segmento</span>
                    <ArrowUpRight strokeWidth={1.5} className="h-3.5 w-3.5 text-cyan-tech" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* Direct Highlight Bar for Chemical & Fertilizer Plants (PRFV / PEAD / Alloys) */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col justify-between gap-3 border border-cyan-tech/35 bg-navy-deep/90 p-5 sm:flex-row sm:items-center">
            <div>
              <div className="font-tech text-[11px] font-semibold tracking-[0.12em] text-cyan-tech uppercase">
                Atuação Especializada · Polo Araxá - MG &amp; Brasil
              </div>
              <div className="mt-1 font-display text-sm font-extrabold text-white uppercase">
                Fertilizantes &amp; Beneficiamento Mineral
              </div>
              <p className="mt-1 text-xs text-slate-300">
                Tanques, lavadores, dutos em PRFV/PEAD, caldeiraria pesada e paradas gerais.
              </p>
            </div>
            <Link
              href="/contato?segmento=Fertilizantes"
              className="inline-flex shrink-0 items-center gap-1.5 border border-cyan-tech/50 px-3.5 py-2 font-tech text-[11px] font-semibold text-cyan-tech uppercase transition-colors hover:bg-cyan-tech hover:text-navy"
            >
              <span>Cotar Fertilizantes</span>
              <ArrowUpRight strokeWidth={1.5} className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="flex flex-col justify-between gap-3 border border-cyan-tech/35 bg-navy-deep/90 p-5 sm:flex-row sm:items-center">
            <div>
              <div className="font-tech text-[11px] font-semibold tracking-[0.12em] text-cyan-tech uppercase">
                Ambientes Quimicamente Agressivos
              </div>
              <div className="mt-1 font-display text-sm font-extrabold text-white uppercase">
                Indústria Química &amp; Processos Corrosivos
              </div>
              <p className="mt-1 text-xs text-slate-300">
                Equipamentos em PRFV, inox 304L/317L/347, Super Austenítico e soldagem ASME IX.
              </p>
            </div>
            <Link
              href={`/contato?segmento=${encodeURIComponent("Química")}`}
              className="inline-flex shrink-0 items-center gap-1.5 border border-cyan-tech/50 px-3.5 py-2 font-tech text-[11px] font-semibold text-cyan-tech uppercase transition-colors hover:bg-cyan-tech hover:text-navy"
            >
              <span>Cotar Química</span>
              <ArrowUpRight strokeWidth={1.5} className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Plant Infrastructure & Quality Standards */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="flex flex-col border border-white/15 bg-navy-deep/90 lg:col-span-5">
            <div className="flex-1 overflow-hidden">
              <img
                src={assetPath("/media/fachada-industrial.jpg")}
                alt="Fachada da planta industrial da Técnica Brasil - MG Industrial em Araxá - MG"
                className="h-full min-h-[260px] w-full object-cover"
              />
            </div>

            <div className="border-t border-white/15 bg-navy p-5">
              <div className="font-tech text-xs font-semibold text-cyan-tech uppercase">
                Base Matriz · Araxá - MG
              </div>
              <p className="mt-1 text-xs text-slate-300">
                Travessa Santa Cruz, 1420 — Vila Fertiza · Atendimento fabril e equipes de campo em
                todo o Brasil.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {QUALITY_PILLARS.map((cap) => {
                const Icon = cap.icon;
                return (
                  <div
                    key={cap.title}
                    className="border border-white/15 bg-navy-deep/85 p-5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-xl font-extrabold text-cyan-tech">
                        {cap.metric}
                      </span>
                      <Icon strokeWidth={1.5} className="h-4 w-4 text-white/80" />
                    </div>
                    <h3 className="mt-3 font-tech text-xs font-semibold text-white uppercase">
                      {cap.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{cap.detail}</p>
                  </div>
                );
              })}
            </div>

            <div className="border border-white/15 bg-navy-deep/90">
              <div className="border-b border-white/15 px-5 py-3 font-tech text-xs font-semibold text-cyan-tech uppercase">
                Qualidade, certificações e normas técnicas atendidas
              </div>
              <div className="grid grid-cols-1 divide-y divide-white/15 sm:grid-cols-2 sm:divide-x">
                {COMPLIANCE_STANDARDS.map((std) => (
                  <div key={std.code} className="px-5 py-3.5">
                    <div className="font-tech text-xs font-semibold text-white uppercase">
                      {std.code}
                    </div>
                    <div className="mt-0.5 text-xs text-slate-300">{std.area}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Non-Negotiable Safety Pillars */}
        <div className="mt-14 border-t border-white/15 pt-14">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <span className="font-tech text-xs font-semibold tracking-[0.14em] text-cyan-tech uppercase">
                Segurança Inegociável · SSMA
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.02em] text-white uppercase sm:text-3xl">
                A integridade da equipe acima de qualquer prazo
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-slate-300 sm:text-sm">
              Gestão de segurança ativa em oficina, campo e paradas gerais industriais — com foco
              absoluto em zero acidentes.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SAFETY_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="border border-white/15 bg-navy-deep/85 p-5"
              >
                <div className="h-[2px] w-8 bg-cyan-tech" aria-hidden="true" />
                <h3 className="mt-3.5 font-tech text-xs font-semibold text-white uppercase">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">{pillar.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Full RQPS/EPS, ABENDI/FBTS/ABRACO & Rede RBC Metrology Tables */}
        <div className="mt-14">
          <QualityMatrixSection variant="dark" />
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 border border-white/15 bg-navy-deep/90 p-6 sm:flex-row sm:items-center">
          <div>
            <div className="font-tech text-xs font-semibold text-cyan-tech uppercase">
              Histórico de Obras
            </div>
            <p className="mt-1 text-sm text-slate-300">
              Explore 4.984 toneladas em spools fabricados, +1 milhão de H/H executados e fotos
              reais de campo.
            </p>
          </div>
          <Link
            href="/obras"
            className="inline-flex items-center gap-2 border border-cyan-tech bg-cyan-tech px-5 py-3 font-tech text-xs font-semibold tracking-[0.1em] text-navy uppercase transition-colors hover:border-white hover:bg-white"
          >
            <span>Ver Histórico de Obras</span>
            <ArrowRight strokeWidth={1.5} className="h-4 w-4 text-navy" />
          </Link>
        </div>
      </div>
    </div>
  );
}
