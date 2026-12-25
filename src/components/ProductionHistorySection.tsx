"use client";

import React, { useState } from "react";
import { TrendingUp } from "lucide-react";

const YEARS = [2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015];

interface BusinessLineSeries {
  id: string;
  rank: string;
  name: string;
  color: string;
  values: number[];
  realized2006To2013: number;
  total2006To2015: number;
}

const BUSINESS_LINES: BusinessLineSeries[] = [
  {
    id: "spools",
    rank: "01",
    name: "Fabricação de Spools",
    color: "#00B4E5",
    values: [120, 600, 1800, 2700, 1850, 3200, 4900, 7880, 5000, 3000],
    realized2006To2013: 23050,
    total2006To2015: 31050,
  },
  {
    id: "estruturas",
    rank: "02",
    name: "Pré-Fabricação de Estrutura Metálica",
    color: "#0B2240",
    values: [253, 879, 1655, 978, 1376, 793, 674, 651, 722, 515],
    realized2006To2013: 7259,
    total2006To2015: 8496,
  },
  {
    id: "equipamentos",
    rank: "03",
    name: "Fabricação de Equipamento de Processo",
    color: "#007094",
    values: [8, 42, 38, 40, 52, 66, 87, 750, 410, 200],
    realized2006To2013: 1083,
    total2006To2015: 1693,
  },
  {
    id: "skids",
    rank: "04",
    name: "Fabricação e Integração de Skids",
    color: "#475569",
    values: [0, 0, 0, 20, 0, 0, 116, 84, 160, 0],
    realized2006To2013: 220,
    total2006To2015: 380,
  },
];

const YEAR_TOTALS = YEARS.map((_, idx) =>
  BUSINESS_LINES.reduce((acc, line) => acc + line.values[idx], 0)
);
const TOTAL_REALIZED_2006_2013 = BUSINESS_LINES.reduce(
  (acc, line) => acc + line.realized2006To2013,
  0
);
const TOTAL_CYCLE_2006_2015 = BUSINESS_LINES.reduce(
  (acc, line) => acc + line.total2006To2015,
  0
);
const PEAK_ANNUAL = Math.max(...YEAR_TOTALS);

function formatTon(val: number): string {
  return val.toLocaleString("pt-BR");
}

export function ProductionHistorySection() {
  const [focusedLine, setFocusedLine] = useState<string>("all");
  const [selectedYearIdx, setSelectedYearIdx] = useState<number>(7); // 2013 peak by default

  // SVG chart geometry
  const width = 880;
  const height = 324;
  const padL = 66;
  const padR = 28;
  const padT = 36;
  const padB = 42;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const maxVal = 8000;

  const xFor = (idx: number) => padL + (idx / (YEARS.length - 1)) * plotW;
  const yFor = (val: number) => padT + plotH - (val / maxVal) * plotH;

  const yTicks = [0, 2000, 4000, 6000, 8000];
  const splitX = (xFor(7) + xFor(8)) / 2;

  return (
    <section className="mt-14 border border-line bg-white/95">
      <div className="flex flex-col justify-between gap-4 border-b border-line bg-surface-tech px-6 py-5 lg:flex-row lg:items-end">
        <div>
          <div className="flex items-center gap-2 text-cyan-dark">
            <TrendingUp strokeWidth={1.5} className="h-4 w-4 text-cyan-tech" aria-hidden="true" />
            <span className="font-tech text-xs font-semibold tracking-[0.14em] uppercase">
              Acervo Histórico Consolidado · 2006 a 2015
            </span>
          </div>
          <h2 className="mt-1.5 font-display text-xl font-extrabold text-navy uppercase sm:text-2xl">
            Evolução de fabricação por linha de negócio (ton)
          </h2>
        </div>

        <div className="flex flex-wrap gap-3">
          <div className="border border-line bg-white px-3.5 py-2">
            <div className="font-tech text-[10px] font-semibold text-ink-muted uppercase">
              Realizado (2006–2013)
            </div>
            <div className="font-display text-base font-extrabold text-navy">
              {formatTon(TOTAL_REALIZED_2006_2013)} t
            </div>
          </div>
          <div className="border border-line bg-white px-3.5 py-2">
            <div className="font-tech text-[10px] font-semibold text-ink-muted uppercase">
              Ciclo Total (2006–2015)
            </div>
            <div className="font-display text-base font-extrabold text-cyan-dark">
              {formatTon(TOTAL_CYCLE_2006_2015)} t
            </div>
          </div>
          <div className="border border-line bg-white px-3.5 py-2">
            <div className="font-tech text-[10px] font-semibold text-ink-muted uppercase">
              Pico Anual (2013)
            </div>
            <div className="font-display text-base font-extrabold text-navy">
              {formatTon(PEAK_ANNUAL)} t
            </div>
          </div>
        </div>
      </div>

      {/* Filter Pills + Selected Year Readout */}
      <div className="flex flex-col justify-between gap-4 border-b border-line px-6 py-4 lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Destacar linha de negócio">
          <button
            type="button"
            onClick={() => setFocusedLine("all")}
            className={`border px-3 py-1.5 font-tech text-[11px] font-semibold uppercase transition-colors ${
              focusedLine === "all"
                ? "border-navy bg-navy text-white"
                : "border-line bg-white text-navy hover:border-navy"
            }`}
          >
            Todas (4 linhas)
          </button>
          {BUSINESS_LINES.map((line) => {
            const active = focusedLine === line.id;
            return (
              <button
                key={line.id}
                type="button"
                onClick={() => setFocusedLine(line.id)}
                className={`inline-flex items-center gap-2 border px-3 py-1.5 font-tech text-[11px] font-semibold uppercase transition-colors ${
                  active
                    ? "border-navy bg-navy text-white"
                    : "border-line bg-white text-navy hover:border-navy"
                }`}
              >
                <span
                  className="h-2 w-2 shrink-0"
                  style={{ backgroundColor: line.color }}
                  aria-hidden="true"
                />
                <span>{line.name}</span>
              </button>
            );
          })}
        </div>

        <div className="font-tech text-xs text-ink-muted">
          Ano selecionado:{" "}
          <strong className="text-navy">
            {YEARS[selectedYearIdx]}
            {selectedYearIdx >= 8 ? " (Expectativa Comercial)" : " (Realizado)"}
          </strong>{" "}
          — Total:{" "}
          <strong className="text-cyan-dark">{formatTon(YEAR_TOTALS[selectedYearIdx])} t</strong>
        </div>
      </div>

      {/* Crisp CAD Vector Line Chart */}
      <div className="px-4 py-6 sm:px-6">
        <div className="overflow-x-auto">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            role="img"
            aria-label="Gráfico histórico de fabricação em toneladas por linha de negócio de 2006 a 2015"
            className="h-auto w-full min-w-[640px]"
          >
            {/* Shaded forecast band (2014-2015) */}
            <rect
              x={splitX}
              y={padT}
              width={width - padR - splitX}
              height={plotH}
              fill="#F8FAFC"
            />
            <line
              x1={splitX}
              y1={padT}
              x2={splitX}
              y2={padT + plotH}
              stroke="#94A3B8"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <text
              x={width - padR - 4}
              y={18}
              textAnchor="end"
              fill="#475569"
              fontSize="10"
              fontFamily="Space Grotesk, sans-serif"
              fontWeight="600"
            >
              EXPECTATIVA COMERCIAL (2014–2015)
            </text>

            {/* Horizontal grid lines */}
            {yTicks.map((tick) => {
              const y = yFor(tick);
              return (
                <g key={tick}>
                  <line
                    x1={padL}
                    y1={y}
                    x2={width - padR}
                    y2={y}
                    stroke="#E2E8F0"
                    strokeWidth="1"
                  />
                  <text
                    x={padL - 10}
                    y={y + 3.5}
                    textAnchor="end"
                    fill="#64748B"
                    fontSize="10"
                    fontFamily="Space Grotesk, sans-serif"
                  >
                    {formatTon(tick)}
                  </text>
                </g>
              );
            })}

            {/* Selected year vertical guide */}
            <line
              x1={xFor(selectedYearIdx)}
              y1={padT}
              x2={xFor(selectedYearIdx)}
              y2={padT + plotH}
              stroke="#00B4E5"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />

            {/* X-axis clickable year labels */}
            {YEARS.map((yr, idx) => {
              const x = xFor(idx);
              const isSelected = idx === selectedYearIdx;
              return (
                <g
                  key={yr}
                  role="button"
                  tabIndex={0}
                  aria-label={`Selecionar ano ${yr}: ${formatTon(YEAR_TOTALS[idx])} toneladas`}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedYearIdx(idx)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedYearIdx(idx);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  <line
                    x1={x}
                    y1={padT + plotH}
                    x2={x}
                    y2={padT + plotH + 5}
                    stroke="#94A3B8"
                    strokeWidth="1"
                  />
                  <text
                    x={x}
                    y={padT + plotH + 20}
                    textAnchor="middle"
                    fill={isSelected ? "#0B2240" : "#64748B"}
                    fontSize="11"
                    fontWeight={isSelected ? "700" : "500"}
                    fontFamily="Space Grotesk, sans-serif"
                  >
                    {yr}
                  </text>
                </g>
              );
            })}

            {/* Series Lines: solid 2006-2013, dashed 2013-2015 */}
            {BUSINESS_LINES.map((line) => {
              const dimmed = focusedLine !== "all" && focusedLine !== line.id;
              const opacity = dimmed ? 0.16 : 1;
              const strokeW = focusedLine === line.id ? 3 : 2.2;

              const solidPoints = line.values
                .slice(0, 8)
                .map((v, i) => `${xFor(i)},${yFor(v)}`)
                .join(" ");
              const dashedPoints = line.values
                .slice(7)
                .map((v, i) => `${xFor(i + 7)},${yFor(v)}`)
                .join(" ");

              return (
                <g key={line.id} opacity={opacity}>
                  <polyline
                    fill="none"
                    stroke={line.color}
                    strokeWidth={strokeW}
                    points={solidPoints}
                  />
                  <polyline
                    fill="none"
                    stroke={line.color}
                    strokeWidth={strokeW}
                    strokeDasharray="6 4"
                    points={dashedPoints}
                  />
                  {line.values.map((v, idx) => (
                    <circle
                      key={`${line.id}-${YEARS[idx]}`}
                      cx={xFor(idx)}
                      cy={yFor(v)}
                      r={idx === selectedYearIdx ? 4.5 : 3}
                      fill={idx === selectedYearIdx ? "#FFFFFF" : line.color}
                      stroke={line.color}
                      strokeWidth="2"
                      onClick={() => setSelectedYearIdx(idx)}
                      className="cursor-pointer"
                    />
                  ))}
                </g>
              );
            })}

            {/* Unit label positioned cleanly above top tick */}
            <text
              x={padL - 10}
              y={18}
              textAnchor="end"
              fill="#0B2240"
              fontSize="10"
              fontWeight="700"
              fontFamily="Space Grotesk, sans-serif"
            >
              TON
            </text>
          </svg>
        </div>

        {/* Selected Year Breakdown Strip */}
        <div className="mt-4 grid grid-cols-1 gap-3 border-t border-line pt-4 sm:grid-cols-2 lg:grid-cols-4">
          {BUSINESS_LINES.map((line) => (
            <div
              key={line.id}
              className="flex items-center justify-between border border-line bg-surface-tech px-3.5 py-2.5"
            >
              <div className="flex min-w-0 items-center gap-2">
                <span
                  className="h-2.5 w-2.5 shrink-0"
                  style={{ backgroundColor: line.color }}
                  aria-hidden="true"
                />
                <span className="truncate text-xs font-medium text-navy">{line.name}</span>
              </div>
              <span className="ml-2 font-tech text-xs font-semibold whitespace-nowrap text-navy">
                {formatTon(line.values[selectedYearIdx])} t
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Responsive Audit Table */}
      <div className="border-t border-line">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] border-collapse text-right text-xs">
            <thead>
              <tr className="border-b border-line bg-surface-tech text-ink-muted">
                <th className="px-5 py-3 text-left font-tech text-[11px] font-semibold uppercase">
                  Linha de Negócio (ton)
                </th>
                {YEARS.map((yr, idx) => (
                  <th
                    key={yr}
                    className={`px-2.5 py-3 font-tech text-[11px] font-semibold ${
                      idx >= 8 ? "text-cyan-dark" : ""
                    }`}
                  >
                    {yr}
                    {idx >= 8 ? "*" : ""}
                  </th>
                ))}
                <th className="px-3.5 py-3 font-tech text-[11px] font-semibold text-navy uppercase">
                  2006–2013
                </th>
                <th className="px-5 py-3 font-tech text-[11px] font-semibold text-cyan-dark uppercase">
                  Total
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {BUSINESS_LINES.map((line) => (
                <tr key={line.id} className="hover:bg-surface-tech/60">
                  <td className="px-5 py-3 text-left font-semibold text-navy">
                    <span className="mr-2 font-tech text-[11px] text-cyan-dark">{line.rank}</span>
                    {line.name}
                  </td>
                  {line.values.map((v, idx) => (
                    <td
                      key={`${line.id}-c-${YEARS[idx]}`}
                      className={`px-2.5 py-3 font-tech ${
                        idx === selectedYearIdx ? "bg-cyan-tech/10 font-bold text-navy" : "text-ink-muted"
                      }`}
                    >
                      {v === 0 ? "—" : formatTon(v)}
                    </td>
                  ))}
                  <td className="px-3.5 py-3 font-tech font-semibold text-navy">
                    {formatTon(line.realized2006To2013)} t
                  </td>
                  <td className="px-5 py-3 font-tech font-bold text-cyan-dark">
                    {formatTon(line.total2006To2015)} t
                  </td>
                </tr>
              ))}
              <tr className="bg-surface-tech font-semibold text-navy">
                <td className="px-5 py-3 text-left font-tech uppercase">Total Anual Consolidado</td>
                {YEAR_TOTALS.map((tot, idx) => (
                  <td key={`tot-${YEARS[idx]}`} className="px-2.5 py-3 font-tech">
                    {formatTon(tot)}
                  </td>
                ))}
                <td className="px-3.5 py-3 font-tech font-extrabold text-navy">
                  {formatTon(TOTAL_REALIZED_2006_2013)} t
                </td>
                <td className="px-5 py-3 font-tech font-extrabold text-cyan-dark">
                  {formatTon(TOTAL_CYCLE_2006_2015)} t
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="border-t border-line bg-surface-tech/60 px-6 py-3 text-[11px] text-ink-muted">
          * 2014 e 2015 representam a curva tracejada de expectativa comercial da série histórica original.
          Os 10 contratos detalhados abaixo (4.984,5 t e 1.032.152 H/H) compõem o recorte documentado por histograma individual de obra.
        </div>
      </div>
    </section>
  );
}
