"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  FileSpreadsheet,
  Users,
  Scale,
  Clock,
  Maximize2,
  X,
  ArrowRight,
} from "lucide-react";
import { assetPath } from "@/lib/assets";

const CONSOLIDATED_LINES = [
  { name: "Fabricação de Spools", total: "31.050 t", share: "74,6%", accent: "bg-cyan-tech" },
  { name: "Pré-Fabricação de Estrutura Metálica", total: "8.496 t", share: "20,4%", accent: "bg-navy" },
  { name: "Fabricação de Equipamento de Processo", total: "1.693 t", share: "4,1%", accent: "bg-cyan-dark" },
  { name: "Fabricação e Integração de Skids", total: "380 t", share: "0,9%", accent: "bg-slate-600" },
];

type FilterCategory = "todos" | "refinarias" | "inox-liga" | "offshore";

interface ProjectRecord {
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
    project: "Terminal de Processamento de Óleo e Gás",
    unit: "Setor Óleo e Gás · Contrato 01",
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
    project: "Unidade de Refino — Spools Multiligas",
    unit: "Setor Refino · Contrato 02",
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
    project: "Unidade de Refino — Múltiplas Ligas",
    unit: "Setor Refino · Contrato 03",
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
    project: "Complexo Petroquímico — Pipe Shop Pesado",
    unit: "Setor Petroquímico · Contrato 04",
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
    project: "Unidade de Tratamento de Gás Natural",
    unit: "Setor Gás Natural · Contrato 05",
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
    project: "Módulos Navais e Offshore",
    unit: "Setor Naval & Offshore · Contrato 06",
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
    project: "Unidade de Refino — Expansão de Processo",
    unit: "Setor Refino · Contrato 07",
    location: "São José dos Campos - SP",
    category: ["refinarias"],
    tonnage: "200,0 t",
    manHours: "36.454 H/H",
    headcount: 48,
    directIndirect: "30 Diretos · 18 Indiretos",
    materials: "Aço Carbono (200 t)",
    inspectionClass: "Classe 02",
    scope:
      "Fabricação de spools industriais para unidade de processo com preparação, montagem, soldagem e expedição controlada.",
  },
  {
    project: "Implantação Industrial em Regime Acelerado",
    unit: "Setor Offshore & Industrial · Contrato 08",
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
    project: "Pipe Shop Industrial — Prazo Concentrado",
    unit: "Setor Offshore & Óleo e Gás · Contrato 09",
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
    project: "Parada Programada de Unidade de Refino",
    unit: "Setor Refino (Parada) · Contrato 10",
    location: "São José dos Campos - SP",
    category: ["refinarias", "inox-liga"],
    tonnage: "40,3 t",
    manHours: "7.930 H/H",
    headcount: 30,
    directIndirect: "17 Diretos · 13 Indiretos",
    materials: "Aço Carbono (37,3 t) · Aço Liga (3,0 t)",
    inspectionClass: "Classes 02 e 04",
    scope:
      "Fabricação dedicada para janela crítica de parada programada de unidade de refino com atendimento em aço carbono e aço liga.",
  },
];

const FIELD_PHOTOS = [
  {
    title: "Torre de processo, forno e piperack industrial",
    caption:
      "Vista geral de unidade petroquímica pesada com torre vertical, plataformas de acesso, içamento por guindaste e linhas de interligação.",
    src: "/media/obras/obra-01-torre-processo.jpg",
  },
  {
    title: "Tanque industrial em PRFV — Teto cônico nervurado (vista aérea)",
    caption:
      "Fabricação sob medida de tanque industrial de grande porte em PRFV (fibra de vidro) com nervuras estruturais radiais, domo central e bocais flangeados.",
    src: "/media/prfv/tanque-prfv-vista-aerea.jpg",
  },
  {
    title: "Rastreabilidade de juntas soldadas em manifold",
    caption:
      "Manifold de processo com válvulas industriais, estrutura metálica de suporte e TAGs removidos (imagem institucional tratada).",
    src: "/media/obras/obra-02-manifold-juntas.jpg",
  },
  {
    title: "Controle de solda em tubulação junto a vaso vertical",
    caption:
      "Inspeção de junta soldada junto a vaso vertical pressurizado e plataformas metálicas de acesso com TAGs removidos (imagem institucional tratada).",
    src: "/media/obras/obra-03-vaso-junta-21.jpg",
  },
  {
    title: "Montagem eletromecânica e suportação sob plataforma",
    caption:
      "Instalação de tubulação vertical e suportes estruturais sob plataforma de grade metálica com acesso normativo (imagem institucional tratada).",
    src: "/media/obras/obra-04-plataforma-tubulacao.jpg",
  },
  {
    title: "Levantamento e inspeção dimensional em campo",
    caption:
      "Verificação metrológica junto a válvulas flangeadas e vaso de processo com equipe uniformizada e EPIs (imagem institucional tratada).",
    src: "/media/obras/obra-05-inspecao-dimensional.jpg",
  },
  {
    title: "Linhas aéreas de processo com jaquetamento térmico em alumínio",
    caption:
      "Tubulações curvas de grande porte integradas a pipe rack misto em aço e concreto, com isolamento térmico acabado em chapa de alumínio.",
    src: "/media/obras/obra-06-tubulacao-isolamento.jpg",
  },
  {
    title: "Equipamento em PRFV de grande porte — Costado e bocais",
    caption:
      "Tanque industrial em PRFV com acabamento em gelcoat, bocais laminados sob medida e equipe em operação de pátio (imagem institucional tratada).",
    src: "/media/prfv/tanque-prfv-costado-nervuras.jpg",
  },
];

const CONSOLIDATED_KPIS = [
  { value: "4.984,5 t", label: "Em spools fabricados", icon: Scale },
  { value: "1.032.152", label: "Homens-Hora (H/H) executados", icon: Clock },
  { value: "10 obras", label: "Grandes contratos documentados", icon: FileSpreadsheet },
  { value: "282 prof.", label: "Pico de efetivo em obra única", icon: Users },
];

const FILTERS: { id: FilterCategory; label: string }[] = [
  { id: "todos", label: "Todas (10)" },
  { id: "refinarias", label: "Refinarias e Gás" },
  { id: "inox-liga", label: "Aço Inox e Liga" },
  { id: "offshore", label: "Offshore e Pipe Shop" },
];

export default function ObrasPage() {
  const [filter, setFilter] = useState<FilterCategory>("todos");
  const [lightboxPhoto, setLightboxPhoto] = useState<(typeof FIELD_PHOTOS)[number] | null>(null);
  const closeLightboxRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!lightboxPhoto) return;
    closeLightboxRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxPhoto(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxPhoto]);

  const visibleProjects =
    filter === "todos" ? PROJECTS : PROJECTS.filter((p) => p.category.includes(filter));

  return (
    <div className="bg-transparent py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-line pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="font-tech text-xs font-semibold tracking-[0.14em] text-cyan-dark uppercase">
              Histórico de Obras e Acervo Técnico
            </span>
            <h1 className="mt-2.5 font-display text-3xl font-extrabold tracking-[-0.02em] text-navy uppercase sm:text-4xl">
              Capacidade comprovada em grandes plantas do Brasil
            </h1>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-ink-muted">
              Indicadores consolidados diretamente dos histogramas de mão de obra e registros reais
              de campo em refinarias, terminais, unidades de gás e estaleiros.
            </p>
          </div>
        </div>

        {/* Consolidated Real KPI Bar */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CONSOLIDATED_KPIS.map((kpi) => {
            const Icon = kpi.icon;
            return (
              <div key={kpi.label} className="border border-line bg-white/95 p-6">
                <div className="flex items-center justify-between">
                  <div className="font-display text-2xl font-extrabold text-navy">{kpi.value}</div>
                  <Icon strokeWidth={1.5} className="h-4 w-4 text-cyan-tech" />
                </div>
                <div className="mt-1.5 text-xs text-ink-muted">{kpi.label}</div>
              </div>
            );
          })}
        </div>

        {/* Consolidated 20-year Production Summary (Numeric Only — Option A, no chart) */}
        <section className="mt-10 border border-line bg-white/95">
          <div className="flex flex-col justify-between gap-3 border-b border-line bg-surface-tech px-6 py-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-tech text-xs font-semibold tracking-[0.14em] text-cyan-dark uppercase">
                Produção Acumulada · 2006 a 2025 (20 Anos)
              </span>
              <h2 className="mt-1 font-display text-lg font-extrabold text-navy uppercase sm:text-xl">
                Resumo consolidado por linha de negócio
              </h2>
            </div>
            <div className="font-display text-2xl font-extrabold text-navy">
              41.619 t <span className="font-tech text-xs font-semibold text-ink-muted uppercase">totais</span>
            </div>
          </div>
          <div className="grid grid-cols-1 divide-y divide-line sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">
            {CONSOLIDATED_LINES.map((line) => (
              <div key={line.name} className="p-5">
                <div className="flex items-center justify-between">
                  <span className={`inline-block h-2 w-2 ${line.accent}`} aria-hidden="true" />
                  <span className="font-tech text-[11px] font-semibold text-cyan-dark">
                    {line.share}
                  </span>
                </div>
                <div className="mt-2 font-display text-xl font-extrabold text-navy">
                  {line.total}
                </div>
                <div className="mt-1 text-xs text-ink-muted">{line.name}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Filterable Project Matrix */}
        <div className="mt-14">
          <div className="flex flex-col justify-between gap-4 border-b border-line pb-5 lg:flex-row lg:items-end">
            <div>
              <span className="font-tech text-xs font-semibold tracking-[0.14em] text-cyan-dark uppercase">
                Histogramas de Mão de Obra
              </span>
              <h2 className="mt-1.5 font-display text-2xl font-extrabold text-navy uppercase">
                Quadro de obras executadas
              </h2>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filtrar obras por categoria"
            >
              {FILTERS.map((f) => {
                const active = filter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFilter(f.id)}
                    className={`border px-3.5 py-2 font-tech text-xs font-semibold transition-colors ${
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

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {visibleProjects.map((item) => (
              <article
                key={item.project}
                className="flex flex-col justify-between border border-line bg-white/95 p-6 transition-colors hover:border-navy/50"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
                    <span className="font-tech font-semibold text-cyan-dark uppercase">
                      {item.location}
                    </span>
                    <span>{item.inspectionClass}</span>
                  </div>

                  <h3 className="mt-2 font-display text-lg font-extrabold text-navy uppercase">
                    {item.project}
                  </h3>
                  <div className="mt-0.5 text-xs font-medium text-navy/80">{item.unit}</div>
                  <p className="mt-2.5 text-xs leading-relaxed text-ink-muted">{item.scope}</p>

                  <div className="mt-5 grid grid-cols-3 border border-line bg-surface-tech">
                    <div className="border-r border-line p-3">
                      <div className="text-[10px] font-medium text-ink-muted uppercase">Peso</div>
                      <div className="mt-0.5 font-display text-sm font-extrabold text-navy">
                        {item.tonnage}
                      </div>
                    </div>
                    <div className="border-r border-line p-3">
                      <div className="text-[10px] font-medium text-ink-muted uppercase">Volume</div>
                      <div className="mt-0.5 font-display text-sm font-extrabold text-navy">
                        {item.manHours}
                      </div>
                    </div>
                    <div className="p-3">
                      <div className="text-[10px] font-medium text-ink-muted uppercase">Efetivo</div>
                      <div className="mt-0.5 font-display text-sm font-extrabold text-cyan-dark">
                        {item.headcount} prof.
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-[11px] text-ink-muted">
                  <span>{item.materials}</span>
                  <span className="font-medium text-navy">{item.directIndirect}</span>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Real Field Photography Gallery */}
        <div className="mt-16">
          <div className="flex flex-col justify-between gap-4 border-b border-line pb-5 sm:flex-row sm:items-end">
            <div>
              <span className="font-tech text-xs font-semibold tracking-[0.14em] text-cyan-dark uppercase">
                Registros Reais de Campo
              </span>
              <h2 className="mt-1.5 font-display text-2xl font-extrabold text-navy uppercase">
                Galeria de execução e inspeção
              </h2>
            </div>
            <p className="max-w-sm text-xs text-ink-muted">
              Clique em qualquer fotografia para ampliar e inspecionar os detalhes em campo.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FIELD_PHOTOS.map((photo, idx) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setLightboxPhoto(photo)}
                className={`group flex flex-col border border-line bg-white/95 text-left transition-colors hover:border-navy focus-visible:outline-2 focus-visible:outline-cyan-tech ${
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
                  <div className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center bg-navy/85 text-white transition-colors group-hover:text-cyan-tech">
                    <Maximize2 strokeWidth={1.5} className="h-3.5 w-3.5" />
                  </div>
                </div>

                <div className="flex-1 p-5">
                  <h3 className="font-display text-sm font-extrabold text-navy uppercase">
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
            <div className="font-tech text-xs font-semibold text-cyan-dark uppercase">
              Contato Comercial e Engenharia
            </div>
            <p className="mt-1 text-sm text-ink-muted">
              Precisa de fabricação de spools, caldeiraria pesada ou mobilização para parada?
              Portfólio detalhado, atestados de capacidade técnica e Data Books referenciais
              disponíveis mediante solicitação e validação comercial.
            </p>
          </div>
          <Link
            href="/contato"
            className="inline-flex items-center gap-2 border border-navy bg-navy px-5 py-3 font-tech text-xs font-semibold tracking-[0.1em] text-white uppercase transition-colors hover:border-cyan-tech hover:bg-navy-muted"
          >
            <span>Solicitar Cotação Técnica</span>
            <ArrowRight strokeWidth={1.5} className="h-4 w-4 text-cyan-tech" />
          </Link>
        </div>
      </div>

      {/* Clean Lightbox */}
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
              <div className="font-tech text-xs font-semibold text-white uppercase">
                {lightboxPhoto.title}
              </div>
              <button
                ref={closeLightboxRef}
                type="button"
                onClick={() => setLightboxPhoto(null)}
                className="inline-flex h-8 w-8 items-center justify-center border border-white/20 text-white hover:border-cyan-tech hover:text-cyan-tech focus-visible:outline-2 focus-visible:outline-cyan-tech"
                aria-label="Fechar ampliação"
              >
                <X strokeWidth={1.5} className="h-4 w-4" />
              </button>
            </div>
            <div className="bg-navy-deep">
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
