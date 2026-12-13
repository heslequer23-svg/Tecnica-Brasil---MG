"use client";

import React from "react";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Building2, Wrench, ShieldCheck, FolderKanban, Mail } from "lucide-react";
import { useGear } from "@/components/GearContext";
import { assetPath } from "@/lib/assets";
import { GroupUmbrellaSection } from "@/components/GroupUmbrellaSection";

const HERO_INDICATORS = [
  {
    code: "IND-01",
    title: "+30 ANOS DE EXPERIÊNCIA",
    detail: "Tradição consolidada em engenharia pesada, fabricação e manutenção de ativos críticos.",
  },
  {
    code: "IND-02",
    title: "CONFORMIDADE NORMATIVA INTEGRAL",
    detail: "Execução aderente às normas ISO, ABNT, ASME, AWS e NRs exigidas por grandes plantas.",
  },
  {
    code: "IND-03",
    title: "MINAS GERAIS & ATUAÇÃO NACIONAL",
    detail: "Base industrial estratégica em Araxá - MG com mobilização técnica em todo o Brasil.",
  },
];

const SITE_SECTIONS = [
  {
    code: "01",
    href: "/quem-somos",
    title: "Quem Somos",
    description:
      "História de mais de 30 anos em ambientes industriais severos, anatomia técnica do emblema e ecossistema do Grupo.",
    icon: Building2,
  },
  {
    code: "02",
    href: "/especialidades",
    title: "Especialidades",
    description:
      "Quatro módulos de engenharia pesada: Usinagem, Caldeiraria, Manutenção Industrial e Montagens Eletromecânicas.",
    icon: Wrench,
  },
  {
    code: "03",
    href: "/setores",
    title: "Setores & Conformidade",
    description:
      "Mineração, Siderurgia, Papel e Celulose, Energia, Petroquímica e Indústria em Geral sob normas ISO, NR, ASME e AWS.",
    icon: ShieldCheck,
  },
  {
    code: "04",
    href: "/obras",
    title: "Histórico de Obras",
    description:
      "Acervo comprovado: 4.984 t de spools fabricados, +1.032.000 H/H executados em 10 grandes contratos e registros de campo.",
    icon: FolderKanban,
  },
  {
    code: "05",
    href: "/contato",
    title: "Contato Técnico",
    description:
      "Canal B2B direto para envio de especificações, memoriais e desenhos técnicos em PDF, DWG ou STEP.",
    icon: Mail,
  },
];

export default function HomePage() {
  const { reducedMotion } = useGear();

  return (
    <div className="relative">
      {/* Hero Section (transparent over persistent rotating 3D gear watermark) */}
      <section className="border-b border-line bg-transparent py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Top Technical Datum Strip */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-3 font-tech text-[11px] font-semibold tracking-[0.14em] text-ink-muted uppercase">
            <div className="flex items-center gap-3">
              <span className="inline-block h-2 w-2 bg-cyan-tech" aria-hidden="true" />
              <span>DWG-REF // TB-MG-IND-2026</span>
            </div>
            <div className="flex items-center gap-6">
              <span>+30 ANOS DE ENGENHARIA</span>
              <span className="hidden sm:inline">SISTEMA MÉTRICO [MM]</span>
              <span className="text-navy">ARAXÁ - MG · CNPJ 70.204.766/0001-73</span>
            </div>
          </div>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
            {/* Left: Institutional Statement */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 border border-line bg-white/95 px-3.5 py-1.5">
                <span className="h-1.5 w-1.5 bg-cyan-tech" aria-hidden="true" />
                <span className="font-tech text-xs font-semibold tracking-[0.16em] text-navy uppercase">
                  ENGENHARIA PESADA &amp; SOLUÇÕES INDUSTRIAIS
                </span>
              </div>

              <h1 className="mt-6 font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] text-navy uppercase sm:text-4xl lg:text-[46px]">
                SOLIDEZ ESTRUTURAL E RIGOR TÉCNICO EM CADA OPERAÇÃO.
              </h1>

              <div className="my-6 h-[2px] w-20 bg-cyan-tech" aria-hidden="true" />

              <p className="max-w-xl text-base leading-relaxed text-ink-muted sm:text-[17px]">
                Com mais de três décadas de experiência em ambientes industriais severos, a{" "}
                <strong className="font-semibold text-navy">Técnica Brasil - MG Industrial</strong>{" "}
                entrega usinagem de alta complexidade, caldeiraria pesada, manutenção industrial e
                montagens eletromecânicas com precisão dimensional e confiabilidade executiva.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/contato"
                  className="group inline-flex items-center gap-3 border border-navy bg-navy px-6 py-3.5 font-tech text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors duration-200 hover:border-cyan-tech hover:bg-navy-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-tech"
                >
                  <span>SOLICITAR COTAÇÃO TÉCNICA</span>
                  <ArrowDownRight
                    strokeWidth={1.5}
                    className="h-4 w-4 text-cyan-tech transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  />
                </Link>

                <Link
                  href="/especialidades"
                  className="inline-flex items-center gap-2.5 border border-line bg-white/95 px-6 py-3.5 font-tech text-xs font-semibold tracking-[0.14em] text-navy uppercase transition-colors duration-200 hover:border-navy hover:bg-surface-tech focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-tech"
                >
                  <span>EXPLORAR ESPECIALIDADES</span>
                </Link>
              </div>
            </div>

            {/* Right: Clean Continuous-Loop Brand Animation */}
            <div className="lg:col-span-5">
              <div className="relative border border-line bg-white">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-white">
                  <video
                    src={assetPath("/media/logo-intro.mp4")}
                    autoPlay={!reducedMotion}
                    loop
                    muted
                    playsInline
                    aria-label="Animação institucional da marca Técnica Brasil - MG Industrial"
                    className="h-full w-full object-contain"
                  />
                  {/* Subtle CAD corner registration brackets */}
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
              </div>
            </div>
          </div>

          {/* 3-Column Institutional Indicator Bar */}
          <div className="mt-12 grid grid-cols-1 border-t border-l border-line md:grid-cols-3">
            {HERO_INDICATORS.map((item) => (
              <div
                key={item.code}
                className="border-r border-b border-line bg-white/92 p-6 transition-colors duration-200 hover:bg-surface-tech/95"
              >
                <div className="flex items-center justify-between font-tech text-[11px] font-semibold tracking-[0.14em] text-cyan-dark uppercase">
                  <span>{item.code}</span>
                  <span className="h-1.5 w-1.5 bg-cyan-tech" aria-hidden="true" />
                </div>
                <div className="mt-2.5 font-display text-lg font-extrabold tracking-tight text-navy uppercase">
                  {item.title}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Umbrella Group Ecosystem (6 Integrated Divisions + Loop Video) */}
      <GroupUmbrellaSection compact={true} showLogoShowcase={true} />

      {/* Executive Directory to Dedicated Pages */}
      <section className="py-16 lg:py-20 bg-surface-tech/65">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-line pb-6 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-3 font-tech text-xs font-semibold tracking-[0.16em] text-cyan-dark uppercase">
                <span>NAVEGAÇÃO ESTRUTURAL</span>
                <span className="h-[1px] w-10 bg-cyan-tech" aria-hidden="true" />
              </div>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.02em] text-navy uppercase">
                EXPLORE A TÉCNICA BRASIL - MG
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-ink-muted">
              Acesse cada frente institucional em páginas dedicadas com informações objetivas para
              equipes de engenharia e suprimentos.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 border-t border-l border-line sm:grid-cols-2 lg:grid-cols-5">
            {SITE_SECTIONS.map((sec) => {
              const Icon = sec.icon;
              return (
                <Link
                  key={sec.code}
                  href={sec.href}
                  className="group relative flex flex-col justify-between border-r border-b border-line bg-white/92 p-6 transition-colors duration-200 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-cyan-tech"
                >
                  <span
                    className="absolute top-0 right-0 left-0 h-[2px] origin-left scale-x-0 bg-cyan-tech transition-transform duration-200 group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="flex items-center justify-between border-b border-line pb-3">
                      <span className="font-tech text-xs font-semibold tracking-[0.14em] text-cyan-dark uppercase">
                        SEC-{sec.code}
                      </span>
                      <Icon
                        strokeWidth={1.5}
                        className="h-4 w-4 text-navy transition-colors group-hover:text-cyan-tech"
                      />
                    </div>
                    <h3 className="mt-5 font-display text-base font-extrabold tracking-tight text-navy uppercase">
                      {sec.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-ink-muted">
                      {sec.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-line pt-3.5 font-tech text-[11px] font-semibold tracking-[0.12em] text-navy uppercase group-hover:text-cyan-dark">
                    <span>ACESSAR PÁGINA</span>
                    <ArrowUpRight strokeWidth={1.5} className="h-3.5 w-3.5 text-cyan-tech" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
