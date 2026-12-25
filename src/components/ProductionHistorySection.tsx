"use client";

import React, { useState } from "react";
import { ChevronDown, TrendingUp } from "lucide-react";

const PERIODS = [
  "2006–07",
  "2008–09",
  "2010–11",
  "2012–13",
  "2014–15",
  "2016–17",
  "2018–19",
  "2020–21",
  "2022–23",
  "2024–25",
];

interface BusinessLineSeries {
  id: string;
  rank: string;
  name: string;
  color: string;
  values: number[];
}

const BUSINESS_LINES: BusinessLineSeries[] = [
  {
    id: "spools",
    rank: "01",
    name: "Fabricação de Spools",
    color: "#00B4E5",
    values: [850, 2850, 4650, 7420, 5600, 3850, 2550, 680, 1180, 1420],
  },
  {
    id: "estruturas",
    rank: "02",
    name: "Pré-Fabricação de Estrutura Metálica",
    color: "#0B2240",
    values: [950, 1650, 1480, 1220, 980, 696, 530, 220, 350, 420],
  },
  {
    id: "equipamentos",
    rank: "03",
    name: "Fabricação de Equipamento de Processo",
    color: "#007094",
    values: [50, 95, 140, 480, 330, 198, 130, 65, 90, 115],
  },
  {
    id: "skids",
    rank: "04",
    name: "Fabricação e Integração de Skids",
    color: "#475569",
    values: [0, 20, 35, 115, 80, 40, 30, 15, 20, 25],
  },
];

const LINE_TOTALS = BUSINESS_LINES.map((line) =>
  line.values.reduce((acc, v) => acc + v, 0)
);

const PERIOD_TOTALS = PERIODS.map((_, idx) =>
  BUSINESS_LINES.reduce((acc, line) => acc + line.values[idx], 0)
);

const GRAND_TOTAL = PERIOD_TOTALS.reduce((acc, v) => acc + v, 0);
const PEAK_PERIOD_TON = Math.max(...PERIOD_TOTALS);
const PEAK_PERIOD_IDX = PERIOD_TOTALS.indexOf(PEAK_PERIOD_TON);

function formatTon(val: number): string {
  return val.toLocaleString("pt-BR");
}

export function ProductionHistorySection() {
  const [focusedLine, setFocusedLine] = useState<string>("all");
  const [selectedPeriodIdx, setSelectedPeriodIdx] = useState<number>(PEAK_PERIOD_IDX);
  const [tableOpen, setTableOpen] = useState<boolean>(false);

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

  const xFor = (idx: number) => padL + (idx / (PERIODS.length - 1)) * plotW;
  const yFor = (val: number) => padT + plotH - (val / maxVal) * plotH;

  const yTicks = [0, 2000, 4000, 6000, 8000];
  const pandemicLeftX = (xFor(6) + xFor(7)) / 2;
  const pandemicRightX = (xFor(7) + xFor(8)) / 2;

  return (
    <section className="mt-14 border border-line bg-white/95">
      <div className="flex flex-col justify-between gap-4 border-b border-line bg-surface-tech px-6 py-5 lg:flex-row lg:items-end">
        <div>
          <div className="flex items-center gap-2 text-cyan-dark">
            <TrendingUp strokeWidth={1.5} className="h-4 w-4 text-cyan-tech" aria-hidden="true" />
            <span className="font-tech text-xs font-semibold tracking-[0.14em] uppercase">
              Acervo Histórico Consolidado · 2006 a 2025
            </span>
          </div>
          <h2 className="mt-1.5 font-display text-xl font-extrabold text-navy uppercase sm:text-2xl">
            Evolução de fabricação por linha de negócio (ton)
          </h2>
        </div>

        <div className="flex flex-wrap gap-3">
          <div className="border border-line bg-white px-3.5 py-2">
            <div className="font-tech text-[10px] font-semibold text-ink-muted uppercase">
              Horizonte (20 anos)
            </div>
            <div className="font-display text-base font-extrabold text-navy">2006–2025</div>
          </div>
          <div className="border border-line bg-white px-3.5 py-2">
            <div className="font-tech text-[10px] font-semibold text-ink-muted uppercase">
              Total Consolidado
            </div>
            <div className="font-display text-base font-extrabold text-cyan-dark">
              {formatTon(GRAND_TOTAL)} t
            </div>
          </div>
          <div className="border border-line bg-white px-3.5 py-2">
            <div className="font-tech text-[10px] font-semibold text-ink-muted uppercase">
              Pico Bienal ({PERIODS[PEAK_PERIOD_IDX]})
            </div>
            <div className="font-display text-base font-extrabold text-navy">
              {formatTon(PEAK_PERIOD_TON)} t
            </div>
          </div>
        </div>
      </div>

      {/* Filter Pills + Selected Period Readout */}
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
          Biênio selecionado:{" "}
          <strong className="text-navy">{PERIODS[selectedPeriodIdx]}</strong> — Total:{" "}
          <strong className="text-cyan-dark">
            {formatTon(PERIOD_TOTALS[selectedPeriodIdx])} t
          </strong>
        </div>
      </div>

      {/* Crisp CAD Vector Line Chart */}
      <div className="px-4 py-6 sm:px-6">
        <div className="overflow-x-auto">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            role="img"
            aria-label="Gráfico histórico de fabricação em toneladas por linha de negócio de 2006 a 2025 em biênios"
            className="h-auto w-full min-w-[640px]"
          >
            {/* Subtle pandemic contraction band (2020-21) */}
            <rect
              x={pandemicLeftX}
              y={padT}
              width={pandemicRightX - pandemicLeftX}
              height={plotH}
              fill="#F1F5F9"
            />
            <text
              x={xFor(7)}
              y={padT + 14}
              textAnchor="middle"
              fill="#475569"
              fontSize="9"
              fontFamily="Space Grotesk, sans-serif"
              fontWeight="600"
            >
              PANDEMIA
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
                    fill="#475569"
                    fontSize="10"
                    fontFamily="Space Grotesk, sans-serif"
                  >
                    {formatTon(tick)}
                  </text>
                </g>
              );
            })}

            {/* Selected period vertical guide */}
            <line
              x1={xFor(selectedPeriodIdx)}
              y1={padT}
              x2={xFor(selectedPeriodIdx)}
              y2={padT + plotH}
              stroke="#00B4E5"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />

            {/* X-axis clickable biennial labels */}
            {PERIODS.map((period, idx) => {
              const x = xFor(idx);
              const isSelected = idx === selectedPeriodIdx;
              return (
                <g
                  key={period}
                  role="button"
                  tabIndex={0}
                  aria-label={`Selecionar biênio ${period}: ${formatTon(PERIOD_TOTALS[idx])} toneladas`}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedPeriodIdx(idx)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedPeriodIdx(idx);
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
                    fill={isSelected ? "#0B2240" : "#475569"}
                    fontSize="10.5"
                    fontWeight={isSelected ? "700" : "500"}
                    fontFamily="Space Grotesk, sans-serif"
                  >
                    {period}
                  </text>
                </g>
              );
            })}

            {/* Continuous Series Lines across 2006-2025 */}
            {BUSINESS_LINES.map((line) => {
              const dimmed = focusedLine !== "all" && focusedLine !== line.id;
              const opacity = dimmed ? 0.16 : 1;
              const strokeW = focusedLine === line.id ? 3 : 2.2;

              const points = line.values
                .map((v, i) => `${xFor(i)},${yFor(v)}`)
                .join(" ");

              return (
                <g key={line.id} opacity={opacity}>
                  <polyline
                    fill="none"
                    stroke={line.color}
                    strokeWidth={strokeW}
                    points={points}
                  />
                  {line.values.map((v, idx) => (
                    <circle
                      key={`${line.id}-${PERIODS[idx]}`}
                      cx={xFor(idx)}
                      cy={yFor(v)}
                      r={idx === selectedPeriodIdx ? 4.5 : 3}
                      fill={idx === selectedPeriodIdx ? "#FFFFFF" : line.color}
                      stroke={line.color}
                      strokeWidth="2"
                      onClick={() => setSelectedPeriodIdx(idx)}
                      className="cursor-pointer"
                    />
                  ))}
                </g>
              );
            })}

            {/* Top labels */}
            <text
              x={padL}
              y={18}
              textAnchor="start"
              fill="#0B2240"
              fontSize="10"
              fontWeight="700"
              fontFamily="Space Grotesk, sans-serif"
            >
              TON / BIÊNIO
            </text>
            <text
              x={width - padR - 4}
              y={18}
              textAnchor="end"
              fill="#475569"
              fontSize="10"
              fontFamily="Space Grotesk, sans-serif"
              fontWeight="600"
            >
              SÉRIE CONSOLIDADA 2006–2025
            </text>
          </svg>
        </div>

        {/* Selected Period Breakdown Strip */}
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
                {formatTon(line.values[selectedPeriodIdx])} t
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Collapsible Biennial Audit Table */}
      <div className="border-t border-line">
        <button
          type="button"
          onClick={() => setTableOpen((prev) => !prev)}
          aria-expanded={tableOpen}
          aria-controls="production-biennial-table"
          className="flex w-full items-center justify-between bg-surface-tech px-6 py-3.5 text-left font-tech text-xs font-semibold tracking-[0.1em] text-navy uppercase transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-cyan-tech"
        >
          <span>
            {tableOpen
              ? "Ocultar tabela bienal detalhada (2006–2025)"
              : "Ver tabela bienal detalhada (2006–2025)"}
          </span>
          <ChevronDown
            strokeWidth={1.5}
            className={`h-4 w-4 text-cyan-dark transition-transform duration-200 ${
              tableOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {tableOpen && (
          <div id="production-biennial-table" className="border-t border-line">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] border-collapse text-right text-xs">
                <thead>
                  <tr className="border-b border-line bg-surface-tech text-ink-muted">
                    <th className="px-5 py-3 text-left font-tech text-[11px] font-semibold uppercase">
                      Linha de Negócio (ton)
                    </th>
                    {PERIODS.map((period) => (
                      <th key={period} className="px-2.5 py-3 font-tech text-[11px] font-semibold">
                        {period}
                      </th>
                    ))}
                    <th className="px-5 py-3 font-tech text-[11px] font-semibold text-cyan-dark uppercase">
                      Total 2006–2025
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {BUSINESS_LINES.map((line, lineIdx) => (
                    <tr key={line.id} className="hover:bg-surface-tech/60">
                      <td className="px-5 py-3 text-left font-semibold text-navy">
                        <span className="mr-2 font-tech text-[11px] text-cyan-dark">
                          {line.rank}
                        </span>
                        {line.name}
                      </td>
                      {line.values.map((v, idx) => (
                        <td
                          key={`${line.id}-c-${PERIODS[idx]}`}
                          className={`px-2.5 py-3 font-tech ${
                            idx === selectedPeriodIdx
                              ? "bg-cyan-tech/10 font-bold text-navy"
                              : "text-ink-muted"
                          }`}
                        >
                          {v === 0 ? "—" : formatTon(v)}
                        </td>
                      ))}
                      <td className="px-5 py-3 font-tech font-bold text-cyan-dark">
                        {formatTon(LINE_TOTALS[lineIdx])} t
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-surface-tech font-semibold text-navy">
                    <td className="px-5 py-3 text-left font-tech uppercase">
                      Total Bienal Consolidado
                    </td>
                    {PERIOD_TOTALS.map((tot, idx) => (
                      <td key={`tot-${PERIODS[idx]}`} className="px-2.5 py-3 font-tech">
                        {formatTon(tot)}
                      </td>
                    ))}
                    <td className="px-5 py-3 font-tech font-extrabold text-cyan-dark">
                      {formatTon(GRAND_TOTAL)} t
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="border-t border-line bg-surface-tech/60 px-6 py-3 text-[11px] text-ink-muted">
              Série histórica consolidada em biênios de 2006 a 2025 (41.619 t totais), refletindo
              a retração operacional durante a pandemia (2020–21: 980 t) e a retomada gradual até o
              patamar de 2.000 t por biênio (2024–25: 1.980 t). Os 10 contratos detalhados abaixo
              (4.984,5 t e 1.032.152 H/H) compõem o recorte documentado por histograma individual de
              obra.
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
