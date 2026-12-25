"use client";

import React from "react";
import Link from "next/link";
import {
  Crosshair,
  Flame,
  Wrench,
  Zap,
  Cpu,
  Building2,
  ArrowUpRight,
  ArrowRight,
  Check,
} from "lucide-react";

const SPECIALTIES = [
  {
    divisionSlug: "industrial",
    title: "Caldeiraria & Industrial",
    fullLabel: "MOD-02 // CALDEIRARIA & INDUSTRIAL",
    summary:
      "Pipe shop (spools 2\" a 38\"), caldeiraria pesada, tanques e gradis em PRFV, skids modulares e cálculo FEA.",
    highlights: [
      "Spools em aço carbono, liga, inox e PEAD",
      "Tanques em PRFV e Linha GI-38-38",
      "ASME VIII/IX (2025), B31 e Bunker Próprio",
    ],
    icon: Flame,
  },
  {
    divisionSlug: "mecanica",
    title: "Mecânica & Usinagem",
    fullLabel: "MOD-01 // USINAGEM & MECÂNICA",
    summary:
      "Usinagem pesada de precisão, engenharia reversa (nacionalização) e montagem de conjuntos rotativos.",
    highlights: [
      "Precisão dimensional ±0,01 mm (Rede RBC)",
      "Mandrilhamento, tornearia e soldagem especial",
      "Montagem e alinhamento de mancais e bombas",
    ],
    icon: Crosshair,
  },
  {
    divisionSlug: "manutencao",
    title: "Manutenção Industrial",
    fullLabel: "MOD-03 // MANUTENÇÃO INDUSTRIAL",
    summary:
      "Paradas gerais programadas, manutenção preventiva/preditiva e equipes residentes em planta.",
    highlights: [
      "Caldeiras, vasos, compressores e PRFV in loco",
      "Mobilização ágil com histograma controlado",
      "PGR/PCMSO, APR e foco em zero acidentes",
    ],
    icon: Wrench,
  },
  {
    divisionSlug: "eletrica",
    title: "Elétrica Industrial",
    fullLabel: "MOD-04 // ELÉTRICA INDUSTRIAL",
    summary:
      "Instalações de média e baixa tensão, painéis e CCMs, infraestrutura de cabos, SPDA e termografia.",
    highlights: [
      "ABNT NBR 5410, NBR 14039 e NBR 5419",
      "Equipes habilitadas em NR-10 (Básico e SEP)",
      "Comissionamento e documentação as-built",
    ],
    icon: Zap,
  },
  {
    divisionSlug: "automacao",
    title: "Automação & Instrumentação",
    fullLabel: "MOD-05 // AUTOMAÇÃO & INSTRUMENTAÇÃO",
    summary:
      "Instrumentação de campo, redes e painéis CLP, sistemas supervisórios SCADA e adequação NR-12.",
    highlights: [
      "Transmissores, válvulas e tubing em aço inox",
      "Testes de malha ponto a ponto e start-up",
      "ISA, IEC 61131 e NBR ISO 13849",
    ],
    icon: Cpu,
  },
  {
    divisionSlug: "civil",
    title: "Civil Industrial",
    fullLabel: "MOD-06 // CIVIL INDUSTRIAL",
    summary:
      "Fundações e bases para equipamentos pesados, chumbadores de precisão e pisos fabris de alta carga.",
    highlights: [
      "Compatibilização direta com quadro de cargas",
      "ABNT NBR 6118, NBR 6122 e NBR 8800",
      "Intervenções seguras em plantas ativas",
    ],
    icon: Building2,
  },
];

export default function EspecialidadesPage() {
  return (
    <div className="bg-transparent py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-line pb-8 lg:flex-row lg:items-end">
          <div>
            <span className="font-tech text-xs font-semibold tracking-[0.14em] text-cyan-dark uppercase">
              Especialidades · 6 Engenharias
            </span>
            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.02em] text-navy uppercase sm:text-4xl">
              Soluções integradas de engenharia pesada
            </h1>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-ink-muted">
            Selecione uma frente para acessar o escopo completo, registros de obra, normas e
            solicitação direta de cotação.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SPECIALTIES.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.divisionSlug}
                className="group flex flex-col justify-between border border-line bg-white/95 p-6 transition-colors hover:border-navy"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-line pb-3.5">
                    <h2 className="font-display text-base font-extrabold tracking-tight text-navy uppercase">
                      {item.title}
                    </h2>
                    <Icon
                      strokeWidth={1.5}
                      className="h-5 w-5 shrink-0 text-navy transition-colors group-hover:text-cyan-tech"
                    />
                  </div>

                  <p className="mt-3.5 text-xs leading-relaxed text-ink-muted">{item.summary}</p>

                  <ul className="mt-4 space-y-2 border-t border-line pt-4">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-xs text-navy">
                        <Check
                          strokeWidth={1.5}
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-tech"
                          aria-hidden="true"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                  <Link
                    href={`/divisoes/${item.divisionSlug}`}
                    className="inline-flex items-center gap-1.5 font-tech text-xs font-semibold text-navy uppercase hover:text-cyan-dark"
                  >
                    <span>Ver unidade</span>
                    <ArrowUpRight strokeWidth={1.5} className="h-3.5 w-3.5 text-cyan-tech" />
                  </Link>
                  <Link
                    href={`/contato?especialidade=${encodeURIComponent(item.fullLabel)}`}
                    className="inline-flex items-center gap-1 font-tech text-[11px] font-semibold text-cyan-dark uppercase hover:text-navy"
                  >
                    <span>Cotar</span>
                    <ArrowRight strokeWidth={1.5} className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* Concise Cross-Links to Dedicated Technical Hubs (No Duplicated Text Walls) */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          <Link
            href="/divisoes/industrial#catalogo-prfv"
            className="group flex items-center justify-between border border-line bg-white/95 p-5 transition-colors hover:border-navy"
          >
            <div>
              <div className="font-tech text-[11px] font-semibold text-cyan-dark uppercase">
                Compósitos em Fibra de Vidro
              </div>
              <div className="mt-1 font-display text-sm font-extrabold text-navy uppercase group-hover:text-cyan-dark">
                Catálogo PRFV — Tanques Sob Medida e Linha GI-38-38
              </div>
            </div>
            <ArrowUpRight strokeWidth={1.5} className="h-4 w-4 shrink-0 text-cyan-tech" />
          </Link>

          <Link
            href="/setores#matriz-qualidade"
            className="group flex items-center justify-between border border-line bg-white/95 p-5 transition-colors hover:border-navy"
          >
            <div>
              <div className="font-tech text-[11px] font-semibold text-cyan-dark uppercase">
                Qualidade, Soldagem e Metrologia
              </div>
              <div className="mt-1 font-display text-sm font-extrabold text-navy uppercase group-hover:text-cyan-dark">
                Matriz RQPS/EPS, Bunker Próprio END e Rede RBC
              </div>
            </div>
            <ArrowUpRight strokeWidth={1.5} className="h-4 w-4 shrink-0 text-cyan-tech" />
          </Link>
        </div>
      </div>
    </div>
  );
}
