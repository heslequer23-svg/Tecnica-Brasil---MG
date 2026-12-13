"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useGear } from "@/components/GearContext";
import { assetPath } from "@/lib/assets";

interface GroupUmbrellaSectionProps {
  showLogoShowcase?: boolean;
  compact?: boolean;
}

const GROUP_DIVISIONS = [
  {
    code: "DIV-01",
    name: "INDUSTRIAL",
    scope: "Caldeiraria pesada, usinagem CNC, estruturas metálicas e fabricação de ativos sob medida.",
    href: "/especialidades",
    active: true,
  },
  {
    code: "DIV-02",
    name: "MANUTENÇÃO",
    scope: "Paradas programadas, manutenção preventiva, preditiva e corretiva em plantas críticas.",
    href: "/especialidades",
    active: false,
  },
  {
    code: "DIV-03",
    name: "AUTOMAÇÃO",
    scope: "Integração de sistemas industriais, instrumentação, painéis e controle de processos.",
    href: "/contato?especialidade=ESCOPO+INTEGRADO",
    active: false,
  },
  {
    code: "DIV-04",
    name: "CIVIL",
    scope: "Bases industriais, infraestrutura fabril, fundações para equipamentos e adequações estruturais.",
    href: "/contato?especialidade=ESCOPO+INTEGRADO",
    active: false,
  },
  {
    code: "DIV-05",
    name: "ELÉTRICA",
    scope: "Instalações elétricas industriais, subestações, força e comando sob normas NR-10.",
    href: "/especialidades",
    active: false,
  },
  {
    code: "DIV-06",
    name: "MECÂNICA",
    scope: "Engenharia mecânica aplicada, conjuntos rotativos, compressores e alinhamento de precisão.",
    href: "/especialidades",
    active: false,
  },
];

const OFFICIAL_DIVISION_LOGOS = [
  {
    code: "FRONT-01",
    label: "TÉCNICA BRASIL - MG INDUSTRIAL",
    src: "/media/logo-engenharia-industrial.jpg",
  },
  {
    code: "FRONT-02",
    label: "TÉCNICA BRASIL - MG ELÉTRICA",
    src: "/media/logo-engenharia-eletrica.jpg",
  },
  {
    code: "FRONT-03",
    label: "TÉCNICA BRASIL - MG MECÂNICA",
    src: "/media/logo-engenharia-mecanica.jpg",
  },
];

export function GroupUmbrellaSection({
  showLogoShowcase = false,
  compact = false,
}: GroupUmbrellaSectionProps) {
  const { reducedMotion } = useGear();

  return (
    <section
      className={`border-b border-line bg-white/86 ${compact ? "py-14 lg:py-16" : "py-14 lg:py-20"}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 gap-6 border-b border-line pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 font-tech text-xs font-semibold tracking-[0.16em] text-cyan-dark uppercase">
              <span>ESTRUTURA GUARDA-CHUVA // GRUPO TÉCNICA BRASIL - MG</span>
              <span className="h-[1px] w-12 bg-cyan-tech" aria-hidden="true" />
            </div>
            <h2 className="mt-3 font-display text-2xl font-extrabold tracking-[-0.02em] text-navy uppercase sm:text-3xl">
              UM ECOSSISTEMA INTEGRADO DE ENGENHARIA MULTIDISCIPLINAR
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-ink-muted">
              Atuamos como <strong className="font-semibold text-navy">grupo corporativo guarda-chuva</strong>,
              integrando seis ramificações técnicas especializadas para entregar projetos completos
              com um único ponto de responsabilidade técnica e operacional.
            </p>
          </div>
        </div>

        {/* Animated Umbrella Video (clean continuous loop) + 6 Ramifications Grid */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col border border-line bg-white lg:col-span-6">
            <div className="relative flex-1 overflow-hidden bg-white">
              <video
                src={assetPath("/media/grupo-corporativo.mp4")}
                autoPlay={!reducedMotion}
                loop
                muted
                playsInline
                aria-label="Organograma animado do Grupo Técnica Brasil - MG Corporativo e suas seis ramificações"
                className="h-full min-h-[260px] w-full object-contain"
              />
              <div
                className="pointer-events-none absolute inset-3 border border-navy/10"
                aria-hidden="true"
              >
                <span className="absolute -top-px -left-px h-2.5 w-2.5 border-t-2 border-l-2 border-cyan-tech" />
                <span className="absolute -top-px -right-px h-2.5 w-2.5 border-t-2 border-r-2 border-cyan-tech" />
                <span className="absolute -bottom-px -left-px h-2.5 w-2.5 border-b-2 border-l-2 border-cyan-tech" />
                <span className="absolute -bottom-px -right-px h-2.5 w-2.5 border-b-2 border-r-2 border-cyan-tech" />
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-line bg-surface-tech px-5 py-3 font-tech text-[11px] font-semibold tracking-[0.12em] text-navy uppercase">
              <span>6 UNIDADES TÉCNICAS INTEGRADAS</span>
              <span className="text-cyan-dark">GESTÃO UNIFICADA</span>
            </div>
          </div>

          <div className="grid grid-cols-1 border-t border-l border-line sm:grid-cols-2 lg:col-span-6">
            {GROUP_DIVISIONS.map((div) => (
              <Link
                key={div.code}
                href={div.href}
                className={`group flex flex-col justify-between border-r border-b border-line p-5 transition-colors duration-200 ${
                  div.active
                    ? "bg-navy text-white hover:bg-navy-muted"
                    : "bg-white/95 text-navy hover:bg-surface-tech"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-tech text-[10px] font-semibold tracking-[0.14em] uppercase ${
                        div.active ? "text-cyan-tech" : "text-cyan-dark"
                      }`}
                    >
                      {div.code}
                    </span>
                    <ArrowUpRight
                      strokeWidth={1.5}
                      className={`h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                        div.active ? "text-cyan-tech" : "text-navy/60 group-hover:text-cyan-tech"
                      }`}
                    />
                  </div>
                  <h3 className="mt-2 font-display text-sm font-extrabold tracking-[0.04em] uppercase">
                    {div.name}
                  </h3>
                  <p
                    className={`mt-1.5 text-xs leading-relaxed ${
                      div.active ? "text-slate-300" : "text-ink-muted"
                    }`}
                  >
                    {div.scope}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Official Engineering Division Logos Showcase (from Google Drive) */}
        {showLogoShowcase && (
          <div className="mt-10">
            <div className="mb-4 font-tech text-[11px] font-semibold tracking-[0.14em] text-ink-muted uppercase">
              IDENTIDADES OFICIAIS DAS FRENTES DE ENGENHARIA
            </div>
            <div className="grid grid-cols-1 border-t border-l border-line md:grid-cols-3">
              {OFFICIAL_DIVISION_LOGOS.map((item) => (
                <div
                  key={item.code}
                  className="border-r border-b border-line bg-white p-4"
                >
                  <div className="aspect-[16/9] w-full overflow-hidden bg-white">
                    <img
                      src={assetPath(item.src)}
                      alt={item.label}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-line pt-2.5 font-tech text-[10px] font-semibold tracking-[0.12em] text-navy uppercase">
                    <span>{item.label}</span>
                    <span className="text-cyan-dark">{item.code}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
