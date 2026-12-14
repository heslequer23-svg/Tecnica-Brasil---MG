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
      "Fabricação, engenharia reversa (nacionalização de equipamentos) e recuperação de componentes mecânicos com controle metrológico rastreado na Rede RBC.",
    specs: [
      { label: "Tolerância & Metrologia", value: "±0,01 mm com instrumentos calibrados na Rede RBC" },
      { label: "Processos", value: "Tornearia, fresamento, mandrilhamento e engenharia reversa" },
      { label: "Entrega", value: "Relatório dimensional certificado por peça" },
    ],
    icon: Crosshair,
  },
  {
    divisionSlug: "industrial",
    title: "Caldeiraria",
    fullLabel: "MOD-02 // CALDEIRARIA",
    cnae: "CNAE 25.13-6-00 · 33.11-2-00 · 22.29-3-02",
    description:
      "Estruturas metálicas e em PRFV, spools (aço carbono, liga, inox e PEAD), tanques, filtros, vasos, integração de skids modulares, cálculo FEA e retrofit industrial.",
    specs: [
      {
        label: "Normas Aplicáveis",
        value: "ASME Sec. IX (ed. 2025/2026) · ASME Sec. VIII · ASME B31 · AWS D1.1 · NBR 8800 / 6123:2023",
      },
      {
        label: "Acervo RQPS / EPS",
        value: "9 faixas de ligas (P11, P5, P9, Inox 304L/317L/347, A106 Gr. B, A333 Gr. 6 e Super Austenítico)",
      },
      {
        label: "Engenharia & Qualidade",
        value: "PRFV/PEAD, cálculo FEA, inspetores ABENDI/FBTS/ABRACO, Rede RBC e Data Book",
      },
    ],
    icon: Flame,
  },
  {
    divisionSlug: "manutencao",
    title: "Manutenção Industrial",
    fullLabel: "MOD-03 // MANUTENÇÃO INDUSTRIAL",
    cnae: "CNAE 33.14-7-04 · 78.20-5-00",
    description:
      "Paradas gerais industriais, manutenção preventiva, preditiva e corretiva em ativos metálicos e PRFV, laminação e reparos in loco com PGR/PCMSO rigorosos.",
    specs: [
      { label: "Regime", value: "Paradas gerais programadas e suporte contínuo em planta" },
      { label: "Ativos", value: "Caldeiraria, PRFV, compressores, tanques, vasos e caldeiras" },
      { label: "Segurança", value: "PGR/PCMSO, APR, NRs e foco em zero acidentes em paradas" },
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

        {/* Normative & Structural Engineering Reference Strip */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="border border-line border-l-2 border-l-cyan-tech bg-white/95 p-6 lg:col-span-7">
            <div className="font-tech text-xs font-semibold tracking-[0.12em] text-cyan-dark uppercase">
              Normas Aplicáveis à Caldeiraria e Tubulações · ASME BPVC
            </div>
            <h2 className="mt-2 font-display text-lg font-extrabold text-navy uppercase">
              ASME Seção IX — Edição 2025 (vigência obrigatória desde jan/2026)
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
              A ASME Seção IX (parte do <em>Boiler and Pressure Vessel Code</em> — BPVC) estabelece
              as regras para qualificar procedimentos e profissionais de soldagem, brasagem e fusão
              plástica. É exigida diretamente por códigos de construção como{" "}
              <strong className="font-semibold text-navy">ASME Seção VIII</strong> (vasos de
              pressão) e <strong className="font-semibold text-navy">ASME B31</strong> (tubulações
              industriais), assegurando integridade estrutural e rastreabilidade em toda junta
              fabricada.
            </p>
          </div>

          <div className="border border-line bg-white/95 p-6 lg:col-span-5">
            <div className="font-tech text-xs font-semibold tracking-[0.12em] text-cyan-dark uppercase">
              Engenharia Estrutural &amp; Compósitos (PRFV)
            </div>
            <h2 className="mt-2 font-display text-lg font-extrabold text-navy uppercase">
              Cálculo FEA, Vento e Interface de Bases
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
              Suporte completo de engenharia com memórias de cálculo (ELU/ELS), análise em elementos
              finitos (CAD 3D), ações de vento conforme{" "}
              <strong className="font-semibold text-navy">ABNT NBR 6123:2023</strong>, quadro de
              cargas e reações nas bases para fundações civis e emissão de ART (Resolução CONFEA nº
              1.137/2023), abrangendo estruturas metálicas e em PRFV.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border border-line bg-white/95 p-6 sm:flex-row sm:items-center">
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
