"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, RotateCcw, Building2, Wrench, ShieldCheck, Mail } from "lucide-react";
import { useGear } from "@/components/GearContext";
import { MECHANICAL_EASE } from "@/lib/motion";
import { assetPath } from "@/lib/assets";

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
      "História de mais de 30 anos em ambientes industriais severos, anatomia técnica do emblema e ecossistema do Grupo Técnica Brasil - MG.",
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
      "Atuação em Mineração, Siderurgia, Papel e Celulose, Energia, Petroquímica e Indústria em Geral sob normas ISO, NR, ASME e AWS.",
    icon: ShieldCheck,
  },
  {
    code: "04",
    href: "/contato",
    title: "Contato Técnico",
    description:
      "Canal B2B direto para envio de especificações, memoriais e desenhos técnicos em PDF, DWG ou STEP.",
    icon: Mail,
  },
];

export default function HomePage() {
  const { reducedMotion } = useGear();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoEnded, setVideoEnded] = useState(false);

  const handleReplay = () => {
    setVideoEnded(false);
    const vid = videoRef.current;
    if (vid) {
      vid.currentTime = 0;
      vid.play().catch(() => {});
    }
  };

  return (
    <div className="relative">
      {/* Hero Section (transparent over persistent rotating 3D gear watermark) */}
      <section className="border-b border-line bg-white/75 backdrop-blur-[1px] py-12 lg:py-16">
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
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: MECHANICAL_EASE }}
                className="inline-flex items-center gap-2.5 border border-line bg-white/90 px-3.5 py-1.5"
              >
                <span className="h-1.5 w-1.5 bg-cyan-tech" aria-hidden="true" />
                <span className="font-tech text-xs font-semibold tracking-[0.16em] text-navy uppercase">
                  ENGENHARIA PESADA &amp; SOLUÇÕES INDUSTRIAIS
                </span>
              </motion.div>

              <motion.h1
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.06, ease: MECHANICAL_EASE }}
                className="mt-6 font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] text-navy uppercase sm:text-4xl lg:text-[46px]"
              >
                SOLIDEZ ESTRUTURAL E RIGOR TÉCNICO EM CADA OPERAÇÃO.
              </motion.h1>

              <div className="my-6 h-[2px] w-20 bg-cyan-tech" aria-hidden="true" />

              <motion.p
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.12, ease: MECHANICAL_EASE }}
                className="max-w-xl text-base leading-relaxed text-ink-muted sm:text-[17px]"
              >
                Com mais de três décadas de experiência em ambientes industriais severos, a{" "}
                <strong className="font-semibold text-navy">Técnica Brasil - MG Industrial</strong>{" "}
                entrega usinagem de alta complexidade, caldeiraria pesada, manutenção industrial e
                montagens eletromecânicas com precisão dimensional e confiabilidade executiva.
              </motion.p>

              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.18, ease: MECHANICAL_EASE }}
                className="mt-8 flex flex-wrap items-center gap-4"
              >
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
              </motion.div>
            </div>

            {/* Right: Official Animated Logo Opening Film */}
            <div className="lg:col-span-5">
              <div className="border border-line bg-white/95">
                <div className="flex items-center justify-between border-b border-line bg-surface-tech px-4 py-2 font-tech text-[10px] font-semibold tracking-[0.12em] text-navy uppercase">
                  <span className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 bg-cyan-tech" aria-hidden="true" />
                    IDENTIDADE INSTITUCIONAL // ANIMAÇÃO OFICIAL
                  </span>
                  <button
                    type="button"
                    onClick={handleReplay}
                    className="inline-flex items-center gap-1 text-ink-muted hover:text-navy"
                    aria-label="Rever animação oficial da marca"
                  >
                    <RotateCcw strokeWidth={1.5} className="h-3 w-3 text-cyan-tech" />
                    <span>REVER</span>
                  </button>
                </div>

                <div className="relative aspect-[16/10] w-full overflow-hidden bg-white">
                  <video
                    ref={videoRef}
                    src={assetPath("/media/logo-intro.mp4")}
                    autoPlay={!reducedMotion}
                    muted
                    playsInline
                    onEnded={() => setVideoEnded(true)}
                    className="h-full w-full object-contain"
                  />
                  {videoEnded && (
                    <div className="pointer-events-none absolute right-3 bottom-3 border border-line bg-white/90 px-2.5 py-1 font-tech text-[10px] font-semibold tracking-[0.1em] text-navy uppercase">
                      TÉCNICA BRASIL - MG INDUSTRIAL
                    </div>
                  )}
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

      {/* Executive Directory to Dedicated Pages */}
      <section className="py-16 lg:py-20 bg-surface-tech/80 backdrop-blur-[1px]">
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

          <div className="mt-8 grid grid-cols-1 border-t border-l border-line sm:grid-cols-2 lg:grid-cols-4">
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
