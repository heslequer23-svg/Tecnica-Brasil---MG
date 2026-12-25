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
  FlaskConical,
  Sprout,
  ArrowUpRight,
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
    name: "Fertilizantes",
    scope:
      "Tanques, lavadores e dutos em PRFV/PEAD, caldeiraria resistente à corrosão e paradas gerais no polo de Araxá - MG e Brasil.",
    icon: Sprout,
  },
  {
    name: "Química",
    scope:
      "Equipamentos em PRFV, inox 304L/317L/347, Super Austenítico e soldagem qualificada sob ASME Seção IX para ambientes agressivos.",
    icon: FlaskConical,
  },
  {
    name: "Petroquímica",
    scope:
      "Spools em aço carbono, liga e inox, vasos de pressão, controle rigoroso ASME/AWS e ensaios não destrutivos.",
    icon: Cylinder,
  },
  {
    name: "Siderurgia",
    scope:
      "Estruturas metálicas de alta carga, pontes rolantes, conjuntos térmicos e recuperação mecânica pesada.",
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
    name: "Indústria em Geral",
    scope:
      "Cimento, manufatura pesada e utilidades industriais com fabricação sob medida, automação e manutenção contínua.",
    icon: Cog,
  },
];

const COMPLIANCE_TAGS = [
  "ASME Sec. IX (ed. 2025)",
  "ASME Sec. VIII",
  "ASME B31",
  "ASME RTP-1",
  "AWS D1.1",
  "ABNT NBR 8800",
  "ABNT NBR 6123:2023",
  "ABNT NBR 15708",
  "ABNT NBR 5410 / 14039 / 5419",
  "ABNT NBR 6118 / 6122",
  "ISO 9001 · ISO 2768",
  "NR-01 · NR-10 · NR-12 · NR-13 · NR-18 · NR-33 · NR-35",
  "CONFEA 1.137/2023 (CREA-MG)",
];

export default function SetoresPage() {
  return (
    <div className="bg-navy/55 py-14 text-white lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <span className="font-tech text-xs font-semibold tracking-[0.14em] text-cyan-tech uppercase">
              Segmentos, SSMA e Qualidade
            </span>
            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.02em] text-white uppercase sm:text-4xl">
              Setores atendidos e matriz de conformidade
            </h1>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-slate-300">
            Atuação nos principais polos da indústria pesada brasileira com atendimento normativo
            integral, SSMA ativo e rastreabilidade documental completa.
          </p>
        </div>

        {/* Unified 8 Industrial Sectors Grid (includes Fertilizantes & Quimica directly) */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SECTORS.map((sector) => {
            const Icon = sector.icon;
            return (
              <article
                key={sector.name}
                className="group flex flex-col justify-between border border-white/15 bg-navy-deep/85 p-5 transition-colors hover:border-cyan-tech"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-base font-extrabold text-white uppercase">
                      {sector.name}
                    </h2>
                    <Icon strokeWidth={1.5} className="h-4 w-4 text-cyan-tech" />
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-300">{sector.scope}</p>
                </div>

                <div className="mt-4 border-t border-white/10 pt-3">
                  <Link
                    href={`/contato?segmento=${encodeURIComponent(sector.name)}`}
                    className="inline-flex items-center gap-1.5 font-tech text-[11px] font-semibold text-slate-200 uppercase transition-colors hover:text-cyan-tech"
                  >
                    <span>Cotar neste segmento</span>
                    <ArrowUpRight strokeWidth={1.5} className="h-3.5 w-3.5 text-cyan-tech" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* Plant Base + Compact Normative Compliance Strip */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="flex flex-col border border-white/15 bg-navy-deep/90 lg:col-span-4">
            <div className="aspect-[16/10] overflow-hidden">
              <img
                src={assetPath("/media/fachada-industrial.jpg")}
                alt="Fachada da planta industrial da Técnica Brasil - MG Industrial em Araxá - MG"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="border-t border-white/15 bg-navy p-4">
              <div className="font-tech text-xs font-semibold text-cyan-tech uppercase">
                Matriz Araxá - MG · Cobertura Nacional
              </div>
              <p className="mt-1 text-xs text-slate-300">
                Travessa Santa Cruz, 1420 — Vila Fertiza · Pipe shop próprio e mobilização em todo
                o Brasil.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between border border-white/15 bg-navy-deep/90 p-6 lg:col-span-8">
            <div>
              <div className="font-tech text-xs font-semibold tracking-[0.12em] text-cyan-tech uppercase">
                Referencial Normativo Aplicado
              </div>
              <h2 className="mt-1.5 font-display text-lg font-extrabold text-white uppercase">
                Códigos de construção, engenharia estrutural e segurança
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Projetos, fabricação e montagens conduzidos sob normas vigentes com emissão de ART
                (CREA-MG), memórias de cálculo FEA (ELU/ELS) e Data Book rastreado.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {COMPLIANCE_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="border border-white/20 bg-navy px-3 py-1.5 font-tech text-[11px] font-semibold text-slate-100"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 border-t border-white/10 pt-3.5 text-xs text-slate-300">
              Confira abaixo os 6 pilares de SSMA e a matriz oficial de qualificações RQPS/EPS,
              inspetores, Bunker Próprio de END e instrumentação Rede RBC.
            </div>
          </div>
        </div>

        {/* Compact Safety Pillars (SSMA) */}
        <div className="mt-12 border-t border-white/15 pt-12">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="font-tech text-xs font-semibold tracking-[0.14em] text-cyan-tech uppercase">
                Segurança Inegociável · SSMA
              </span>
              <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-[-0.02em] text-white uppercase">
                Cultura de zero acidentes em oficina e paradas
              </h2>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SAFETY_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="border border-white/15 bg-navy-deep/85 p-4"
              >
                <h3 className="font-tech text-xs font-semibold text-cyan-tech uppercase">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{pillar.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Single Source of Truth: Full RQPS/EPS, Inspectors, NDT Bunker & Rede RBC Metrology */}
        <div id="matriz-qualidade" className="mt-10 scroll-mt-24">
          <QualityMatrixSection variant="dark" />
        </div>
      </div>
    </div>
  );
}
