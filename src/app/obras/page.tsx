"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FileSpreadsheet,
  Users,
  Scale,
  Clock,
  Camera,
  Maximize2,
  X,
  ArrowRight,
} from "lucide-react";
import { useGear } from "@/components/GearContext";
import { assetPath } from "@/lib/assets";
import { MECHANICAL_EASE } from "@/lib/motion";

type FilterCategory = "todos" | "refinarias" | "inox-liga" | "offshore";

interface ProjectRecord {
  code: string;
  project: string;
  unit: string;
  location: string;
  category: Exclude<FilterCategory, "todos">[];
  tonnage: string;
  manHours: string;
  headcount: number;
  directIndirect: string;
  materials: string;
  inspectionClass: string;
  scope: string;
}

const PROJECTS: ProjectRecord[] = [
  {
    code: "OBR-01",
    project: "Consórcio SPS — TECAB",
    unit: "Terminal de Cabiúnas",
    location: "Macaé - RJ",
    category: ["refinarias", "inox-liga", "offshore"],
    tonnage: "1.967,0 t",
    manHours: "398.257 H/H",
    headcount: 282,
    directIndirect: "192 Diretos · 90 Indiretos",
    materials: "Aço Carbono (1.544 t) · Aço Inox (423 t)",
    inspectionClass: "Classes 01, 02 e 04",
    scope:
      "Fabricação de spools industriais de grande porte, montagem de tubulações e soldagem qualificada em pipe shop.",
  },
  {
    code: "OBR-02",
    project: "Consórcio CTT — Tomé / Technip",
    unit: "RPBC — Refinaria Presidente Bernardes",
    location: "Cubatão - SP",
    category: ["refinarias", "inox-liga"],
    tonnage: "1.000,0 t",
    manHours: "212.723 H/H",
    headcount: 112,
    directIndirect: "73 Diretos · 39 Indiretos",
    materials: "Aço Carbono (484 t) · Aço Liga (165 t) · Inox (351 t)",
    inspectionClass: "Classes 02 e 04",
    scope:
      "Fabricação de spools em múltiplas ligas metálicas de alta criticidade com controle dimensional e rastreabilidade integral.",
  },
  {
    code: "OBR-03",
    project: "Construcap — REGAP",
    unit: "Refinaria Gabriel Passos",
    location: "Betim - MG",
    category: ["refinarias", "inox-liga"],
    tonnage: "732,6 t",
    manHours: "165.675 H/H",
    headcount: 104,
    directIndirect: "68 Diretos · 36 Indiretos",
    materials: "Aço Carbono (498 t) · Aço Liga (104 t) · Inox (131 t)",
    inspectionClass: "Classes 02 e 04",
    scope:
      "Fabricação de spools em aço carbono, liga e inox para unidade de refino em Minas Gerais sob inspeção normativa severa.",
  },
  {
    code: "OBR-04",
    project: "Jaraguá Equipamentos — COMPERJ",
    unit: "Complexo Petroquímico",
    location: "Itaboraí - RJ",
    category: ["refinarias"],
    tonnage: "360,0 t",
    manHours: "75.253 H/H",
    headcount: 91,
    directIndirect: "59 Diretos · 32 Indiretos",
    materials: "Aço Carbono (360 t)",
    inspectionClass: "Classe 02",
    scope:
      "Fabricação em pipe shop de conjuntos tubulares pesados em aço carbono com movimentação e soldagem qualificada.",
  },
  {
    code: "OBR-05",
    project: "Schahin — UTGCA",
    unit: "Unidade de Tratamento de Gás",
    location: "Caraguatatuba - SP",
    category: ["refinarias", "inox-liga", "offshore"],
    tonnage: "298,0 t",
    manHours: "59.373 H/H",
    headcount: 55,
    directIndirect: "34 Diretos · 21 Indiretos",
    materials: "Aço Carbono (292 t) · Aço Liga (6 t) · Inox",
    inspectionClass: "Classes 02 e 04",
    scope:
      "Fabricação de spools para planta de processamento de gás natural com rastreabilidade de juntas e soldagem especial.",
  },
  {
    code: "OBR-06",
    project: "Estaleiro BRASA",
    unit: "Complexo Naval & Offshore",
    location: "Niterói - RJ",
    category: ["offshore"],
    tonnage: "210,5 t",
    manHours: "44.308 H/H",
    headcount: 67,
    directIndirect: "42 Diretos · 25 Indiretos",
    materials: "Aço Carbono (210,5 t)",
    inspectionClass: "Classes 02 e 04",
    scope:
      "Fabricação de tubulações e spools em aço carbono para módulos offshore e indústria naval pesada.",
  },
  {
    code: "OBR-07",
    project: "Potencial C5+ — REVAP",
    unit: "Refinaria Henrique Lage",
    location: "São José dos Campos - SP",
    category: ["refinarias"],
    tonnage: "200,0 t",
    manHours: "36.454 H/H",
    headcount: 48,
    directIndirect: "30 Diretos · 18 Indiretos",
    materials: "Aço Carbono (200 t)",
    inspectionClass: "Classe 02",
    scope:
      "Fabricação de spools industriais para unidade C5+ com preparação, montagem, soldagem e expedição controlada.",
  },
  {
    code: "OBR-08",
    project: "Engecampo",
    unit: "Implantação Industrial",
    location: "Brasil",
    category: ["offshore"],
    tonnage: "120,0 t",
    manHours: "21.530 H/H",
    headcount: 43,
    directIndirect: "26 Diretos · 17 Indiretos",
    materials: "Aço Carbono (120 t)",
    inspectionClass: "Classe 02",
    scope:
      "Fabricação de spools de aço carbono em regime acelerado de 594 horas com equipe dedicada de preparação e solda.",
  },
  {
    code: "OBR-09",
    project: "Jaraguá — Onerosa",
    unit: "Pipe Shop Industrial",
    location: "Brasil",
    category: ["offshore"],
    tonnage: "56,1 t",
    manHours: "10.649 H/H",
    headcount: 47,
    directIndirect: "29 Diretos · 18 Indiretos",
    materials: "Aço Carbono (56,1 t)",
    inspectionClass: "Classe 02",
    scope:
      "Fabricação técnica de spools em prazo concentrado (270 horas) com alta produtividade de soldagem em oficina.",
  },
  {
    code: "OBR-10",
    project: "Potencial — Parada REVAP",
    unit: "Refinaria Henrique Lage",
    location: "São José dos Campos - SP",
    category: ["refinarias", "inox-liga"],
    tonnage: "40,3 t",
    manHours: "7.930 H/H",
    headcount: 30,
    directIndirect: "17 Diretos · 13 Indiretos",
    materials: "Aço Carbono (37,3 t) · Aço Liga (3,0 t)",
    inspectionClass: "Classes 02 e 04",
    scope:
      "Fabricação dedicada para janela crítica de parada programada de refinaria com atendimento em aço carbono e aço liga.",
  },
];

const FIELD_PHOTOS = [
  {
    code: "REG-01",
    title: "Torre de Processo, Forno e Piperack Industrial",
    caption:
      "Vista geral de unidade petroquímica pesada com torre vertical, plataformas de acesso, içamento por guindaste e linhas de interligação.",
    src: "/media/obras/obra-01-torre-processo.jpg",
  },
  {
    code: "REG-02",
    title: "Rastreabilidade de Juntas Soldadas — Linha CC-10303-003",
    caption:
      "Manifold de processo com marcação técnica de juntas (Junta 13 / Junta Criada), válvulas industriais e estrutura metálica de suporte.",
    src: "/media/obras/obra-02-manifold-juntas.jpg",
  },
  {
    code: "REG-03",
    title: "Controle de Solda em Tubulação — Vaso V-30602 A",
    caption:
      "Identificação direta em campo de juntas soldadas junto a vaso vertical pressurizado e plataformas metálicas de inspeção.",
    src: "/media/obras/obra-03-vaso-junta-21.jpg",
  },
  {
    code: "REG-04",
    title: "Montagem Eletromecânica e Suportação — Linha CC-10251-001",
    caption:
      "Instalação de tubulação vertical e suportes estruturais sob plataforma de grade metálica com acesso normativo.",
    src: "/media/obras/obra-04-plataforma-tubulacao.jpg",
  },
  {
    code: "REG-05",
    title: "Levantamento e Inspeção Dimensional em Campo",
    caption:
      "Verificação metrológica em campo junto a válvulas flangeadas e vaso de processo durante operação no Consórcio SPS.",
    src: "/media/obras/obra-05-inspecao-dimensional.jpg",
  },
];

const CONSOLIDATED_KPIS = [
  {
    code: "KPI-01",
    value: "4.984,5 t",
    label: "Tonelagem Total em Spools Documentados",
    icon: Scale,
  },
  {
    code: "KPI-02",
    value: "1.032.152",
    label: "Homens-Hora (H/H) em Histogramas Reais",
    icon: Clock,
  },
  {
    code: "KPI-03",
    value: "10 OBRAS",
    label: "Grandes Contratos Industriais Registrados",
    icon: FileSpreadsheet,
  },
  {
    code: "KPI-04",
    value: "282 PROF.",
    label: "Pico de Efetivo em Obra Única (TECAB)",
    icon: Users,
  },
];

const FILTERS: { id: FilterCategory; label: string }[] = [
  { id: "todos", label: "TODAS AS OBRAS (10)" },
  { id: "refinarias", label: "REFINARIAS & GÁS" },
  { id: "inox-liga", label: "AÇO INOX & AÇO LIGA" },
  { id: "offshore", label: "OFFSHORE & PIPE SHOP" },
];

export default function ObrasPage() {
  const { reducedMotion } = useGear();
  const [filter, setFilter] = useState<FilterCategory>("todos");
  const [lightboxPhoto, setLightboxPhoto] = useState<(typeof FIELD_PHOTOS)[number] | null>(null);

  const visibleProjects =
    filter === "todos"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category.includes(filter));

  return (
    <div className="bg-transparent py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="grid grid-cols-1 gap-8 border-b border-line pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 font-tech text-xs font-semibold tracking-[0.16em] text-cyan-dark uppercase">
              <span>04 // HISTÓRICO DE OBRAS &amp; ACERVO TÉCNICO</span>
              <span className="h-[1px] w-12 bg-cyan-tech" aria-hidden="true" />
            </div>
            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.02em] text-navy uppercase sm:text-4xl">
              CAPACIDADE COMPROVADA EM GRANDES PLANTAS DO BRASIL
            </h1>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-ink-muted">
              Indicadores consolidados diretamente dos histogramas técnicos de mão de obra e
              registros reais de execução em refinarias, terminais, unidades de gás, estaleiros e
              grandes complexos industriais.
            </p>
          </div>
        </div>

        {/* Consolidated Real KPI Bar */}
        <div className="mt-10 grid grid-cols-1 border-t border-l border-line sm:grid-cols-2 lg:grid-cols-4">
          {CONSOLIDATED_KPIS.map((kpi) => {
            const Icon = kpi.icon;
            return (
              <div
                key={kpi.code}
                className="border-r border-b border-line bg-white/94 p-6"
              >
                <div className="flex items-center justify-between font-tech text-[11px] font-semibold tracking-[0.14em] text-cyan-dark uppercase">
                  <span>{kpi.code}</span>
                  <Icon strokeWidth={1.5} className="h-4 w-4 text-navy" />
                </div>
                <div className="mt-3 font-display text-2xl font-extrabold tracking-tight text-navy">
                  {kpi.value}
                </div>
                <div className="mt-1 text-xs text-ink-muted">{kpi.label}</div>
              </div>
            );
          })}
        </div>

        {/* Filterable Project Histogram Matrix */}
        <div className="mt-14">
          <div className="flex flex-col justify-between gap-4 border-b border-line pb-5 lg:flex-row lg:items-end">
            <div>
              <div className="font-tech text-xs font-semibold tracking-[0.14em] text-cyan-dark uppercase">
                ACERVO DOCUMENTADO // HISTOGRAMAS DE MÃO DE OBRA
              </div>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.02em] text-navy uppercase">
                QUADRO TÉCNICO DE OBRAS EXECUTADAS
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar obras por categoria">
              {FILTERS.map((f) => {
                const active = filter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFilter(f.id)}
                    className={`border px-3 py-1.5 font-tech text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors ${
                      active
                        ? "border-navy bg-navy text-white"
                        : "border-line bg-white/95 text-navy hover:border-navy"
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 border-t border-l border-line md:grid-cols-2">
            {visibleProjects.map((item, idx) => (
              <motion.article
                key={item.code}
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: (idx % 2) * 0.05, ease: MECHANICAL_EASE }}
                className="group relative flex flex-col justify-between border-r border-b border-line bg-white/94 p-6 transition-colors hover:bg-surface-tech/96"
              >
                <span
                  className="absolute top-0 right-0 left-0 h-[2px] origin-left scale-x-0 bg-cyan-tech transition-transform duration-200 group-hover:scale-x-100"
                  aria-hidden="true"
                />

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="border border-navy bg-navy px-2 py-0.5 font-tech text-[10px] font-semibold tracking-[0.14em] text-white uppercase">
                        {item.code}
                      </span>
                      <span className="font-tech text-[11px] font-semibold tracking-[0.1em] text-cyan-dark uppercase">
                        {item.location}
                      </span>
                    </div>
                    <span className="font-tech text-[10px] font-semibold tracking-[0.1em] text-ink-muted uppercase">
                      {item.inspectionClass}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-extrabold tracking-tight text-navy uppercase">
                    {item.project}
                  </h3>
                  <div className="mt-0.5 font-tech text-xs font-semibold tracking-[0.08em] text-cyan-dark uppercase">
                    {item.unit}
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-ink-muted">{item.scope}</p>

                  {/* 3 Quantitative Engineering Metrics */}
                  <div className="mt-5 grid grid-cols-3 border border-line bg-surface-tech">
                    <div className="border-r border-line p-3">
                      <div className="font-tech text-[9px] font-semibold tracking-[0.12em] text-ink-muted uppercase">
                        PESO TOTAL
                      </div>
                      <div className="mt-0.5 font-display text-sm font-extrabold text-navy">
                        {item.tonnage}
                      </div>
                    </div>
                    <div className="border-r border-line p-3">
                      <div className="font-tech text-[9px] font-semibold tracking-[0.12em] text-ink-muted uppercase">
                        VOLUME H/H
                      </div>
                      <div className="mt-0.5 font-display text-sm font-extrabold text-navy">
                        {item.manHours}
                      </div>
                    </div>
                    <div className="p-3">
                      <div className="font-tech text-[9px] font-semibold tracking-[0.12em] text-ink-muted uppercase">
                        EFETIVO
                      </div>
                      <div className="mt-0.5 font-display text-sm font-extrabold text-cyan-dark">
                        {item.headcount} PROF.
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 font-tech text-[10px] font-semibold tracking-[0.06em] text-ink-muted uppercase">
                  <span>{item.materials}</span>
                  <span className="text-navy">{item.directIndirect}</span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Real Field Photography Gallery */}
        <div className="mt-16">
          <div className="flex flex-col justify-between gap-4 border-b border-line pb-5 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-2 font-tech text-xs font-semibold tracking-[0.14em] text-cyan-dark uppercase">
                <Camera strokeWidth={1.5} className="h-4 w-4 text-cyan-tech" />
                <span>REGISTROS REAIS DE CAMPO</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.02em] text-navy uppercase">
                GALERIA TÉCNICA DE EXECUÇÃO E INSPEÇÃO
              </h2>
            </div>
            <p className="max-w-sm text-xs text-ink-muted">
              Clique em qualquer registro fotográfico para inspecionar detalhes de soldagem,
              rastreabilidade de juntas e montagem em planta.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 border-t border-l border-line sm:grid-cols-2 lg:grid-cols-3">
            {FIELD_PHOTOS.map((photo, idx) => (
              <button
                key={photo.code}
                type="button"
                onClick={() => setLightboxPhoto(photo)}
                className={`group flex flex-col border-r border-b border-line bg-white/95 text-left transition-colors hover:bg-surface-tech focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-cyan-tech ${
                  idx === 0 ? "sm:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden bg-navy-deep ${
                    idx === 0 ? "aspect-[16/9]" : "aspect-[4/3]"
                  }`}
                >
                  <img
                    src={assetPath(photo.src)}
                    alt={photo.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-3 left-3 border border-white/25 bg-navy/85 px-2.5 py-1 font-tech text-[10px] font-semibold tracking-[0.14em] text-cyan-tech uppercase">
                    {photo.code}
                  </div>
                  <div className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center border border-white/25 bg-navy/85 text-white transition-colors group-hover:border-cyan-tech group-hover:text-cyan-tech">
                    <Maximize2 strokeWidth={1.5} className="h-3.5 w-3.5" />
                  </div>
                </div>

                <div className="flex-1 p-5">
                  <h3 className="font-display text-sm font-extrabold tracking-tight text-navy uppercase">
                    {photo.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted">{photo.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border border-line bg-white/95 p-6 sm:flex-row sm:items-center">
          <div>
            <div className="font-tech text-[11px] font-semibold tracking-[0.14em] text-cyan-dark uppercase">
              PRÓXIMA ETAPA // 05. CONTATO TÉCNICO
            </div>
            <p className="mt-1 text-sm text-ink-muted">
              Precisa de fabricação de spools, caldeiraria pesada ou mobilização para parada?
              Envie seu escopo para nossa engenharia.
            </p>
          </div>
          <Link
            href="/contato"
            className="inline-flex items-center gap-2 border border-navy bg-navy px-5 py-3 font-tech text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:border-cyan-tech hover:bg-navy-muted"
          >
            <span>SOLICITAR COTAÇÃO TÉCNICA</span>
            <ArrowRight strokeWidth={1.5} className="h-4 w-4 text-cyan-tech" />
          </Link>
        </div>
      </div>

      {/* Minimalist CAD Lightbox */}
      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.title}
          onClick={() => setLightboxPhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/92 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl border border-white/20 bg-navy-deep"
          >
            <div className="flex items-center justify-between border-b border-white/15 px-5 py-3">
              <div className="font-tech text-xs font-semibold tracking-[0.14em] text-cyan-tech uppercase">
                {lightboxPhoto.code} // {lightboxPhoto.title}
              </div>
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                className="inline-flex h-8 w-8 items-center justify-center border border-white/20 text-white hover:border-cyan-tech hover:text-cyan-tech"
                aria-label="Fechar ampliação"
              >
                <X strokeWidth={1.5} className="h-4 w-4" />
              </button>
            </div>
            <div className="bg-black">
              <img
                src={assetPath(lightboxPhoto.src)}
                alt={lightboxPhoto.title}
                className="max-h-[72vh] w-full object-contain"
              />
            </div>
            <div className="border-t border-white/15 px-5 py-3.5 text-xs text-slate-300">
              {lightboxPhoto.caption}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
