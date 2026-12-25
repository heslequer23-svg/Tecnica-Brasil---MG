import React from "react";
import { Check, ShieldCheck, Gauge, Flame, Radiation } from "lucide-react";
import {
  RQPS_EPS_PROCEDURES,
  WELDER_PROCESSES,
  QUALIFIED_INSPECTORS,
  METROLOGY_INSTRUMENTS,
  BUNKER_NDT_HIGHLIGHT,
} from "@/data/qualityMatrix";

interface QualityMatrixSectionProps {
  variant?: "light" | "dark";
}

export function QualityMatrixSection({ variant = "light" }: QualityMatrixSectionProps) {
  const isDark = variant === "dark";

  return (
    <section
      className={
        isDark
          ? "border-t border-white/15 py-14"
          : "border-b border-line bg-surface-tech/75 py-14 lg:py-20"
      }
    >
      <div className={isDark ? "" : "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"}>
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <span
              className={`font-tech text-xs font-semibold tracking-[0.14em] uppercase ${
                isDark ? "text-cyan-tech" : "text-cyan-dark"
              }`}
            >
              Controle de Qualidade · Soldagem · Metrologia RBC
            </span>
            <h2
              className={`mt-2 font-display text-2xl font-extrabold tracking-[-0.02em] uppercase sm:text-3xl ${
                isDark ? "text-white" : "text-navy"
              }`}
            >
              Matriz de qualificações RQPS / EPS e inspeção técnica
            </h2>
          </div>

          <p
            className={`max-w-md text-xs leading-relaxed sm:text-sm ${
              isDark ? "text-slate-300" : "text-ink-muted"
            }`}
          >
            Acervo técnico estruturado sob <strong className={isDark ? "text-white" : "text-navy"}>ASME Seção IX (ed. 2025)</strong> e{" "}
            <strong className={isDark ? "text-white" : "text-navy"}>AWS D1.1</strong>, com inspetores qualificados ABENDI/FBTS/ABRACO e metrologia rastreada pela Rede RBC.
          </p>
        </div>

        {/* Clean Responsive RQPS / EPS Table */}
        <div
          className={`mt-8 border ${
            isDark ? "border-white/15 bg-navy-deep/90" : "border-line bg-white/95"
          }`}
        >
          <div
            className={`flex flex-wrap items-center justify-between gap-2 border-b px-5 py-3.5 ${
              isDark ? "border-white/15 bg-navy" : "border-line bg-surface-tech"
            }`}
          >
            <div className="flex items-center gap-2">
              <Flame strokeWidth={1.5} className="h-4 w-4 text-cyan-tech" aria-hidden="true" />
              <span
                className={`font-tech text-xs font-semibold tracking-[0.1em] uppercase ${
                  isDark ? "text-white" : "text-navy"
                }`}
              >
                Procedimentos Qualificados de Soldagem (RQPS / EPS)
              </span>
            </div>
            <span
              className={`font-tech text-[11px] font-semibold uppercase ${
                isDark ? "text-cyan-tech" : "text-cyan-dark"
              }`}
            >
              9 faixas de ligas industriais
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left text-xs">
              <thead>
                <tr
                  className={
                    isDark
                      ? "border-b border-white/15 bg-navy/70 text-cyan-tech"
                      : "border-b border-line bg-surface-tech/80 text-ink-muted"
                  }
                >
                  <th className="px-5 py-3 font-tech text-[11px] font-semibold tracking-[0.08em] uppercase">
                    Material / Norma ASTM
                  </th>
                  <th className="px-4 py-3 font-tech text-[11px] font-semibold tracking-[0.08em] uppercase">
                    P-Number
                  </th>
                  <th className="px-4 py-3 font-tech text-[11px] font-semibold tracking-[0.08em] uppercase">
                    Processos Qualificados
                  </th>
                  <th className="px-5 py-3 font-tech text-[11px] font-semibold tracking-[0.08em] uppercase">
                    Aplicação / Tratamento Térmico
                  </th>
                </tr>
              </thead>
              <tbody className={isDark ? "divide-y divide-white/10" : "divide-y divide-line"}>
                {RQPS_EPS_PROCEDURES.map((proc) => (
                  <tr
                    key={proc.material}
                    className={
                      isDark ? "hover:bg-white/[0.03]" : "hover:bg-surface-tech/60"
                    }
                  >
                    <td
                      className={`px-5 py-3.5 font-semibold ${
                        isDark ? "text-white" : "text-navy"
                      }`}
                    >
                      {proc.material}
                    </td>
                    <td
                      className={`px-4 py-3.5 font-tech font-semibold whitespace-nowrap ${
                        isDark ? "text-cyan-tech" : "text-cyan-dark"
                      }`}
                    >
                      {proc.pNumber}
                    </td>
                    <td className={`px-4 py-3.5 ${isDark ? "text-slate-200" : "text-ink-muted"}`}>
                      {proc.processes}
                    </td>
                    <td className={`px-5 py-3.5 ${isDark ? "text-slate-300" : "text-ink-muted"}`}>
                      {proc.notes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 3-Column Technical Grid: Inspectors + Welders + Metrology RBC */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Qualified Inspectors */}
          <div
            className={`border p-6 lg:col-span-5 ${
              isDark ? "border-white/15 bg-navy-deep/90" : "border-line bg-white/95"
            }`}
          >
            <div className="flex items-center justify-between border-b pb-3.5 border-current/10">
              <div>
                <div
                  className={`font-tech text-[11px] font-semibold tracking-[0.12em] uppercase ${
                    isDark ? "text-cyan-tech" : "text-cyan-dark"
                  }`}
                >
                  Qualificação ABENDI / FBTS / ABRACO
                </div>
                <h3
                  className={`mt-1 font-display text-base font-extrabold uppercase ${
                    isDark ? "text-white" : "text-navy"
                  }`}
                >
                  Corpo de Inspetores
                </h3>
              </div>
              <ShieldCheck strokeWidth={1.5} className="h-5 w-5 text-cyan-tech" aria-hidden="true" />
            </div>

            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {QUALIFIED_INSPECTORS.map((role) => (
                <li
                  key={role}
                  className={`flex items-start gap-2 text-xs ${
                    isDark ? "text-slate-200" : "text-ink-muted"
                  }`}
                >
                  <Check
                    strokeWidth={1.5}
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-tech"
                    aria-hidden="true"
                  />
                  <span>{role}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Qualified Welders */}
          <div
            className={`border p-6 lg:col-span-4 ${
              isDark ? "border-white/15 bg-navy-deep/90" : "border-line bg-white/95"
            }`}
          >
            <div className="flex items-center justify-between border-b pb-3.5 border-current/10">
              <div>
                <div
                  className={`font-tech text-[11px] font-semibold tracking-[0.12em] uppercase ${
                    isDark ? "text-cyan-tech" : "text-cyan-dark"
                  }`}
                >
                  ASME Seção IX (ed. 2025) · AWS D1.1
                </div>
                <h3
                  className={`mt-1 font-display text-base font-extrabold uppercase ${
                    isDark ? "text-white" : "text-navy"
                  }`}
                >
                  Soldadores e Processos
                </h3>
              </div>
              <Flame strokeWidth={1.5} className="h-5 w-5 text-cyan-tech" aria-hidden="true" />
            </div>

            <dl className={`mt-4 divide-y ${isDark ? "divide-white/10" : "divide-line"}`}>
              {WELDER_PROCESSES.map((wp) => (
                <div key={wp.code} className="flex items-baseline justify-between gap-3 py-2">
                  <dt
                    className={`font-tech text-xs font-semibold ${
                      isDark ? "text-cyan-tech" : "text-cyan-dark"
                    }`}
                  >
                    {wp.code}
                  </dt>
                  <dd
                    className={`text-right text-xs ${
                      isDark ? "text-slate-200" : "text-ink-muted"
                    }`}
                  >
                    {wp.name}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Metrology & NDT */}
          <div
            className={`flex flex-col justify-between border p-6 lg:col-span-3 ${
              isDark ? "border-white/15 bg-navy-deep/90" : "border-line bg-white/95"
            }`}
          >
            <div>
              <div className="flex items-center justify-between border-b pb-3.5 border-current/10">
                <div>
                  <div
                    className={`font-tech text-[11px] font-semibold tracking-[0.12em] uppercase ${
                      isDark ? "text-cyan-tech" : "text-cyan-dark"
                    }`}
                  >
                    Calibração Rastreada
                  </div>
                  <h3
                    className={`mt-1 font-display text-base font-extrabold uppercase ${
                      isDark ? "text-white" : "text-navy"
                    }`}
                  >
                    Metrologia &amp; END
                  </h3>
                </div>
                <Gauge strokeWidth={1.5} className="h-5 w-5 text-cyan-tech" aria-hidden="true" />
              </div>

              <p
                className={`mt-4 text-xs leading-relaxed ${
                  isDark ? "text-slate-300" : "text-ink-muted"
                }`}
              >
                Utilizamos instrumentos de medição e teste (dimensionais, dureza, aderência,
                manômetros e testes hidrostáticos) calibrados em laboratórios credenciados pela{" "}
                <strong className={isDark ? "text-white" : "text-navy"}>
                  Rede Brasileira de Calibração (RBC)
                </strong>
                .
              </p>

              <p
                className={`mt-3 text-xs leading-relaxed ${
                  isDark ? "text-slate-300" : "text-ink-muted"
                }`}
              >
                Nosso setor de Metrologia realiza verificação periódica garantindo rastreabilidade e
                confiabilidade, integrado a ensaios não destrutivos (LP, PM, Ultrassom,
                Estanqueidade e{" "}
                <strong className={isDark ? "text-white" : "text-navy"}>
                  Gamagrafia/Radiografia com Bunker Próprio
                </strong>
                ).
              </p>
            </div>

            <div
              className={`mt-5 border-t pt-3.5 font-tech text-[11px] font-semibold uppercase ${
                isDark
                  ? "border-white/15 text-cyan-tech"
                  : "border-line text-cyan-dark"
              }`}
            >
              Rastreabilidade integral em Data Book
            </div>
          </div>
        </div>

        {/* Dedicated NDT Bunker & RBC-Calibrated Instrument Park */}
        <div
          className={`mt-6 border ${
            isDark ? "border-white/15 bg-navy-deep/90" : "border-line bg-white/95"
          }`}
        >
          <div
            className={`flex flex-col justify-between gap-4 border-b border-l-2 border-l-cyan-tech p-6 lg:flex-row lg:items-center ${
              isDark ? "border-b-white/15 bg-navy" : "border-b-line bg-surface-tech"
            }`}
          >
            <div>
              <div className="flex items-center gap-2">
                <Radiation strokeWidth={1.5} className="h-4 w-4 text-cyan-tech" aria-hidden="true" />
                <span
                  className={`font-tech text-[11px] font-semibold tracking-[0.12em] uppercase ${
                    isDark ? "text-cyan-tech" : "text-cyan-dark"
                  }`}
                >
                  {BUNKER_NDT_HIGHLIGHT.badge}
                </span>
              </div>
              <h3
                className={`mt-1.5 font-display text-base font-extrabold uppercase sm:text-lg ${
                  isDark ? "text-white" : "text-navy"
                }`}
              >
                {BUNKER_NDT_HIGHLIGHT.title}
              </h3>
              <p
                className={`mt-1.5 max-w-3xl text-xs leading-relaxed ${
                  isDark ? "text-slate-300" : "text-ink-muted"
                }`}
              >
                {BUNKER_NDT_HIGHLIGHT.detail}
              </p>
            </div>
          </div>

          <div className="p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
              <span
                className={`font-tech text-[11px] font-semibold tracking-[0.12em] uppercase ${
                  isDark ? "text-cyan-tech" : "text-cyan-dark"
                }`}
              >
                Instrumentação Própria de Laboratório e Campo (Calibração Rede RBC)
              </span>
              <span
                className={`font-tech text-[11px] uppercase ${
                  isDark ? "text-slate-300" : "text-ink-muted"
                }`}
              >
                Verificação periódica rastreada
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {METROLOGY_INSTRUMENTS.map((inst) => (
                <div
                  key={inst.category}
                  className={`border p-4 ${
                    isDark
                      ? "border-white/15 bg-navy/70"
                      : "border-line bg-surface-tech/70"
                  }`}
                >
                  <div
                    className={`font-tech text-[10px] font-semibold tracking-[0.12em] uppercase ${
                      isDark ? "text-cyan-tech" : "text-cyan-dark"
                    }`}
                  >
                    {inst.category}
                  </div>
                  <div
                    className={`mt-1 font-display text-xs font-extrabold uppercase ${
                      isDark ? "text-white" : "text-navy"
                    }`}
                  >
                    {inst.model}
                  </div>
                  <p
                    className={`mt-1.5 text-xs leading-relaxed ${
                      isDark ? "text-slate-300" : "text-ink-muted"
                    }`}
                  >
                    {inst.application}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
