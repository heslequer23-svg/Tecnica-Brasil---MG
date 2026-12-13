"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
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
import { useGear } from "@/components/GearContext";
import { MECHANICAL_EASE } from "@/lib/motion";
import { assetPath } from "@/lib/assets";

const SECTORS = [
  {
    code: "SEG-01",
    name: "Mineração",
    scope:
      "Caldeiraria pesada, chutes, britagem, correias transportadoras, usinagem e manutenção em paradas de planta.",
    icon: Mountain,
  },
  {
    code: "SEG-02",
    name: "Siderurgia",
    scope:
      "Estruturas metálicas de alta carga, pontes rolantes, conjuntos térmicos, soldagem qualificada e recuperação mecânica.",
    icon: Factory,
  },
  {
    code: "SEG-03",
    name: "Papel e Celulose",
    scope:
      "Tubulações industriais, tanques, digestores, caldeiras de recuperação e paradas programadas multidisciplinares.",
    icon: Layers,
  },
  {
    code: "SEG-04",
    name: "Energia",
    scope:
      "Montagens eletromecânicas, alinhamento de conjuntos rotativos, subestações industriais e infraestrutura pesada.",
    icon: Zap,
  },
  {
    code: "SEG-05",
    name: "Petroquímica",
    scope:
      "Vasos de pressão, linhas de processo, controle rigoroso de soldagem ASME/AWS e inspeção por ensaios não destrutivos.",
    icon: Cylinder,
  },
  {
    code: "SEG-06",
    name: "Indústria em Geral",
    scope:
      "Fertilizantes, cimento, química e manufatura pesada com soluções sob medida de fabricação e manutenção contínua.",
    icon: Cog,
  },
];

const COMPLIANCE_STANDARDS = [
  { code: "ISO 9001", area: "Gestão da Qualidade e Rastreabilidade Documental" },
  { code: "NR-10 · NR-12 · NR-13", area: "Segurança Elétrica, Máquinas e Vasos de Pressão" },
  { code: "NR-18 · NR-33 · NR-35", area: "Montagem Industrial, Espaço Confinado e Altura" },
  { code: "ASME Sec. VIII / IX", area: "Projeto de Vasos e Qualificação de Procedimentos de Solda" },
  { code: "AWS D1.1 · NBR 8800", area: "Soldagem Estrutural e Cálculo de Estruturas de Aço" },
  { code: "END · DATA BOOK", area: "Testes, Análises Técnicas (CNAE 71.20-1-00) e Certificados" },
];

const QUALITY_PILLARS = [
  {
    icon: ShieldCheck,
    metric: "100%",
    title: "Conformidade por Segmento",
    detail:
      "Atendimento integral às exigências normativas, auditorias de segurança e padrões de grandes contratantes.",
  },
  {
    icon: Gauge,
    metric: "±0,01mm",
    title: "Controle Metrológico",
    detail:
      "Inspeção dimensional calibrada, testes e análises técnicas documentadas em Data Book completo.",
  },
  {
    icon: HardHat,
    metric: "ZERO",
    title: "Cultura de Segurança",
    detail: "Equipes habilitadas em todas as NRs críticas com APR rigorosa em campo e oficina.",
  },
  {
    icon: FileCheck2,
    metric: "ART",
    title: "Engenharia Registrada",
    detail:
      "Responsabilidade técnica CREA-MG, procedimentos qualificados e rastreabilidade total de materiais.",
  },
];

export default function SetoresPage() {
  const { reducedMotion } = useGear();

  return (
    <div className="bg-navy/45 text-white py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3 font-tech text-xs font-semibold tracking-[0.16em] text-cyan-tech uppercase">
              <span>03 // SEGMENTOS &amp; CONFORMIDADE</span>
              <span className="h-[1px] w-12 bg-cyan-tech" aria-hidden="true" />
            </div>
            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.02em] text-white uppercase sm:text-4xl">
              SETORES ATENDIDOS E QUALIDADE CERTIFICADA
            </h1>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-slate-300">
            Atuação consolidada nos seis grandes pilares da indústria pesada brasileira, com
            atendimento integral às certificações e normas técnicas exigidas por cada segmento.
          </p>
        </div>

        {/* 6 Industrial Sectors Grid */}
        <div className="mt-10 grid grid-cols-1 border-t border-l border-white/15 sm:grid-cols-2 lg:grid-cols-3">
          {SECTORS.map((sector, idx) => {
            const Icon = sector.icon;
            return (
              <motion.article
                key={sector.code}
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.38, delay: idx * 0.05, ease: MECHANICAL_EASE }}
                className="group relative flex flex-col justify-between border-r border-b border-white/15 bg-navy-deep/82 p-6 transition-colors duration-200 hover:bg-navy-muted/75"
              >
                <span
                  className="absolute top-0 right-0 left-0 h-[2px] origin-left scale-x-0 bg-cyan-tech transition-transform duration-200 group-hover:scale-x-100"
                  aria-hidden="true"
                />

                <div>
                  <div className="flex items-center justify-between border-b border-white/15 pb-3">
                    <span className="font-tech text-[11px] font-semibold tracking-[0.14em] text-cyan-tech uppercase">
                      {sector.code}
                    </span>
                    <Icon
                      strokeWidth={1.5}
                      className="h-5 w-5 text-white/80 transition-colors group-hover:text-cyan-tech"
                    />
                  </div>

                  <h2 className="mt-5 font-display text-lg font-extrabold tracking-tight text-white uppercase">
                    {sector.name}
                  </h2>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-300">{sector.scope}</p>
                </div>

                <div className="mt-5 border-t border-white/10 pt-3">
                  <Link
                    href={`/contato?segmento=${encodeURIComponent(sector.name)}`}
                    className="inline-flex items-center gap-1.5 font-tech text-[11px] font-semibold tracking-[0.12em] text-slate-200 uppercase transition-colors hover:text-cyan-tech"
                  >
                    <span>COTAR PARA ESTE SEGMENTO</span>
                    <ArrowUpRight strokeWidth={1.5} className="h-3.5 w-3.5 text-cyan-tech" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Quality, Certifications & Plant Infrastructure Block */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="flex flex-col border border-white/15 bg-navy-deep/90 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-white/15 px-4 py-2.5 font-tech text-[11px] font-semibold tracking-[0.12em] uppercase">
              <span className="flex items-center gap-2 text-cyan-tech">
                <span className="h-1.5 w-1.5 bg-cyan-tech" aria-hidden="true" />
                PLANTA INDUSTRIAL // ARAXÁ - MG
              </span>
              <span className="text-slate-400">VILA FERTIZA</span>
            </div>

            <div className="relative flex-1 overflow-hidden">
              <img
                src={assetPath("/media/fachada-industrial.jpg")}
                alt="Fachada institucional da planta industrial da Técnica Brasil - MG Industrial"
                className="h-full min-h-[240px] w-full object-cover"
              />
              <div
                className="pointer-events-none absolute inset-4 border border-cyan-tech/30"
                aria-hidden="true"
              >
                <span className="absolute -top-px -left-px h-3 w-3 border-t-2 border-l-2 border-cyan-tech" />
                <span className="absolute -top-px -right-px h-3 w-3 border-t-2 border-r-2 border-cyan-tech" />
                <span className="absolute -bottom-px -left-px h-3 w-3 border-b-2 border-l-2 border-cyan-tech" />
                <span className="absolute -bottom-px -right-px h-3 w-3 border-b-2 border-r-2 border-cyan-tech" />
              </div>
            </div>

            <div className="grid grid-cols-2 divide-x divide-white/15 border-t border-white/15 bg-navy px-4 py-3 font-tech text-[11px] uppercase">
              <div>
                <div className="text-slate-400">MATRIZ</div>
                <div className="mt-0.5 font-semibold text-white">ARAXÁ - MG</div>
              </div>
              <div className="pl-4">
                <div className="text-slate-400">CONFORMIDADE</div>
                <div className="mt-0.5 font-semibold text-cyan-tech">ISO · NR · ASME · AWS</div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 lg:col-span-7">
            <div className="grid grid-cols-1 border-t border-l border-white/15 sm:grid-cols-2">
              {QUALITY_PILLARS.map((cap) => {
                const Icon = cap.icon;
                return (
                  <div
                    key={cap.title}
                    className="border-r border-b border-white/15 bg-navy-deep/85 p-5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-xl font-extrabold tracking-tight text-cyan-tech">
                        {cap.metric}
                      </span>
                      <Icon strokeWidth={1.5} className="h-4 w-4 text-white/75" />
                    </div>
                    <h3 className="mt-3 font-tech text-xs font-semibold tracking-[0.08em] text-white uppercase">
                      {cap.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{cap.detail}</p>
                  </div>
                );
              })}
            </div>

            <div className="border border-white/15 bg-navy-deep/90">
              <div className="border-b border-white/15 px-5 py-2.5 font-tech text-[11px] font-semibold tracking-[0.14em] text-cyan-tech uppercase">
                QUALIDADE, CERTIFICAÇÕES E NORMAS TÉCNICAS ATENDIDAS
              </div>
              <div className="grid grid-cols-1 divide-y divide-white/15 sm:grid-cols-2 sm:divide-x">
                {COMPLIANCE_STANDARDS.map((std) => (
                  <div key={std.code} className="px-5 py-3">
                    <div className="font-tech text-xs font-semibold tracking-[0.12em] text-white uppercase">
                      {std.code}
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-300">{std.area}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Next Route CTA */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border border-white/15 bg-navy-deep/90 p-6 sm:flex-row sm:items-center">
          <div>
            <div className="font-tech text-[11px] font-semibold tracking-[0.14em] text-cyan-tech uppercase">
              PRÓXIMA ETAPA // 04. HISTÓRICO DE OBRAS
            </div>
            <p className="mt-1 text-sm text-slate-300">
              Explore 4.984 toneladas em spools fabricados, +1 milhão de H/H executados e registros
              reais de campo.
            </p>
          </div>
          <Link
            href="/obras"
            className="inline-flex items-center gap-2 border border-cyan-tech bg-cyan-tech px-5 py-3 font-tech text-xs font-semibold tracking-[0.14em] text-navy uppercase transition-colors hover:bg-white hover:border-white"
          >
            <span>VER HISTÓRICO DE OBRAS</span>
            <ArrowRight strokeWidth={1.5} className="h-4 w-4 text-navy" />
          </Link>
        </div>
      </div>
    </div>
  );
}
