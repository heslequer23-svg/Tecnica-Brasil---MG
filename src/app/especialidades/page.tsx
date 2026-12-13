"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Crosshair, Flame, Wrench, Cpu, ArrowUpRight, ArrowRight } from "lucide-react";
import { useGear } from "@/components/GearContext";
import { MECHANICAL_EASE } from "@/lib/motion";

const SPECIALTIES = [
  {
    code: "MOD-01",
    title: "USINAGEM",
    fullLabel: "MOD-01 // USINAGEM",
    cnae: "CNAE 25.39-0-01 · 25.39-0-02",
    description:
      "Fabricação e recuperação de componentes mecânicos complexos com controle dimensional rigoroso, tornearia pesada, fresamento e tratamento superficial metálico.",
    specs: [
      { label: "Tolerância Padrão", value: "±0,01 mm sob controle metrológico" },
      { label: "Processos", value: "Tornearia, fresamento, mandrilhamento e revestimento" },
      { label: "Documentação", value: "Relatório dimensional certificado por peça" },
    ],
    icon: Crosshair,
  },
  {
    code: "MOD-02",
    title: "CALDEIRARIA",
    fullLabel: "MOD-02 // CALDEIRARIA",
    cnae: "CNAE 25.13-6-00 · 33.11-2-00",
    description:
      "Estruturas metálicas pesadas, vasos, dutos, tanques, reservatórios e conjuntos soldados fabricados sob normas técnicas rigorosas e inspeção qualificada.",
    specs: [
      { label: "Normas Aplicáveis", value: "ASME Sec. VIII · AWS D1.1 · ABNT NBR 8800" },
      { label: "Escopo", value: "Vasos, tanques, dutos, chutes e estruturas pesadas" },
      { label: "Qualidade", value: "Ensaios Não Destrutivos (END) e Data Book" },
    ],
    icon: Flame,
  },
  {
    code: "MOD-03",
    title: "MANUTENÇÃO INDUSTRIAL",
    fullLabel: "MOD-03 // MANUTENÇÃO INDUSTRIAL",
    cnae: "CNAE 33.14-7-04 · 78.20-5-00",
    description:
      "Paradas programadas, manutenção preventiva, preditiva e corretiva para máxima disponibilidade operacional de ativos, compressores e linhas críticas.",
    specs: [
      { label: "Regime Operacional", value: "Paradas programadas e suporte emergencial" },
      { label: "Especialidades", value: "Mecânica pesada, compressores e caldeiras" },
      { label: "Equipes", value: "Mão de obra técnica qualificada em NRs" },
    ],
    icon: Wrench,
  },
  {
    code: "MOD-04",
    title: "MONTAGENS ELETROMECÂNICAS",
    fullLabel: "MOD-04 // MONTAGENS ELETROMECÂNICAS",
    cnae: "CNAE 33.21-0-00 · 43.21-5-00",
    description:
      "Instalação, alinhamento de precisão e comissionamento de equipamentos, linhas industriais, infraestrutura elétrica e sistemas eletromecânicos integrados.",
    specs: [
      { label: "Implantação", value: "Montagem mecânica, elétrica e alinhamento a laser" },
      { label: "Segurança", value: "Conformidade NR-10, NR-12, NR-18, NR-33 e NR-35" },
      { label: "Entrega", value: "Testes integrados e comissionamento assistido" },
    ],
    icon: Cpu,
  },
];

export default function EspecialidadesPage() {
  const { reducedMotion } = useGear();

  return (
    <div className="bg-white/78 backdrop-blur-[1px] py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-line pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3 font-tech text-xs font-semibold tracking-[0.16em] text-cyan-dark uppercase">
              <span>02 // ESPECIALIDADES</span>
              <span className="h-[1px] w-12 bg-cyan-tech" aria-hidden="true" />
            </div>
            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.02em] text-navy uppercase sm:text-4xl">
              SOLUÇÕES TÉCNICAS DE ENGENHARIA PESADA
            </h1>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-ink-muted">
            Quatro módulos estruturais integrados para fabricação, recuperação, montagem e
            manutenção de ativos industriais sob especificações técnicas rigorosas.
          </p>
        </div>

        {/* Clean 4-Column Technical Grid (no cluttered 3D selector box — persistent background watermark handles the 3D presence) */}
        <div className="mt-10 grid grid-cols-1 border-t border-l border-line sm:grid-cols-2 lg:grid-cols-4">
          {SPECIALTIES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.code}
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: MECHANICAL_EASE }}
                className="group relative flex flex-col justify-between border-r border-b border-line bg-white/92 p-6 transition-colors duration-200 hover:bg-surface-tech/95"
              >
                <span
                  className="absolute top-0 right-0 left-0 h-[2px] origin-left scale-x-0 bg-cyan-tech transition-transform duration-200 group-hover:scale-x-100"
                  aria-hidden="true"
                />

                <div>
                  <div className="flex items-center justify-between border-b border-line pb-3.5">
                    <span className="border border-navy bg-navy px-2.5 py-0.5 font-tech text-[10px] font-semibold tracking-[0.14em] text-white uppercase">
                      {item.code}
                    </span>
                    <Icon
                      strokeWidth={1.5}
                      className="h-4 w-4 text-navy transition-colors group-hover:text-cyan-tech"
                    />
                  </div>

                  <h2 className="mt-5 font-display text-base font-extrabold tracking-tight text-navy uppercase">
                    {item.title}
                  </h2>

                  <div className="mt-1 font-tech text-[10px] font-semibold tracking-[0.08em] text-cyan-dark uppercase">
                    {item.cnae}
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-ink-muted">{item.description}</p>

                  <dl className="mt-5 divide-y divide-line border-t border-b border-line">
                    {item.specs.map((spec) => (
                      <div key={spec.label} className="py-2.5">
                        <dt className="font-tech text-[10px] font-semibold tracking-[0.1em] text-ink-muted uppercase">
                          {spec.label}
                        </dt>
                        <dd className="mt-0.5 text-xs font-medium text-navy">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="mt-6">
                  <Link
                    href={`/contato?especialidade=${encodeURIComponent(item.fullLabel)}`}
                    className="inline-flex items-center gap-1.5 font-tech text-[11px] font-semibold tracking-[0.12em] text-navy uppercase transition-colors hover:text-cyan-dark"
                  >
                    <span>SOLICITAR COTAÇÃO</span>
                    <ArrowUpRight strokeWidth={1.5} className="h-3.5 w-3.5 text-cyan-tech" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Next Route CTA */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border border-line bg-surface-tech/92 p-6 sm:flex-row sm:items-center">
          <div>
            <div className="font-tech text-[11px] font-semibold tracking-[0.14em] text-cyan-dark uppercase">
              PRÓXIMA ETAPA // 03. SETORES &amp; CONFORMIDADE
            </div>
            <p className="mt-1 text-sm text-ink-muted">
              Veja os seis grandes segmentos industriais atendidos e nossa matriz de certificações.
            </p>
          </div>
          <Link
            href="/setores"
            className="inline-flex items-center gap-2 border border-navy bg-navy px-5 py-3 font-tech text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:border-cyan-tech hover:bg-navy-muted"
          >
            <span>VER SETORES &amp; CONFORMIDADE</span>
            <ArrowRight strokeWidth={1.5} className="h-4 w-4 text-cyan-tech" />
          </Link>
        </div>
      </div>
    </div>
  );
}
