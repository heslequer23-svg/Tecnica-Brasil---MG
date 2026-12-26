"use client";

import React from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowRight, ArrowUpRight, MessageSquare, FileDown } from "lucide-react";
import { useGear } from "@/components/GearContext";
import { assetPath } from "@/lib/assets";
import { GroupUmbrellaSection } from "@/components/GroupUmbrellaSection";

const IndustrialSkidSection = dynamic(
  () =>
    import("@/components/skid/IndustrialSkidSection").then(
      (mod) => mod.IndustrialSkidSection
    ),
  {
    ssr: false,
    loading: () => (
      <section
        aria-label="Carregando instalação industrial interativa 3D"
        className="flex h-[calc(100vh-4.5rem)] w-full items-center justify-center border-b border-white/10 bg-[#07172C] font-tech text-xs tracking-[0.14em] text-cyan-tech uppercase"
      >
        Inicializando Skid Modular 3D...
      </section>
    ),
  }
);

const KEY_FIGURES = [
  {
    value: "+30 anos",
    title: "De experiência em engenharia pesada",
    detail: "Atuação contínua em refinarias, mineração, siderurgia e grandes plantas.",
  },
  {
    value: "4.984 t",
    title: "Em spools industriais documentados",
    detail: "Aço carbono, aço liga e aço inox sob Classes de Inspeção 01, 02 e 04.",
  },
  {
    value: "+1 milhão",
    title: "De Homens-Hora (H/H) executados",
    detail: "Conformidade integral em ISO, ASME, AWS, ABNT e NRs em todo o Brasil.",
  },
];

const FEATURED_WORKS = [
  {
    name: "Terminal de Óleo e Gás",
    location: "Setor Óleo e Gás · Macaé - RJ",
    metric: "1.967 t · 398.257 H/H · 282 prof.",
    image: "/media/obras/obra-01-torre-processo.jpg",
  },
  {
    name: "Unidade de Refino — Multiligas",
    location: "Setor Refino · Betim - MG",
    metric: "732,6 t · 165.675 H/H · 104 prof.",
    image: "/media/obras/obra-03-vaso-junta-21.jpg",
  },
  {
    name: "Unidade de Refino — Spools Críticos",
    location: "Setor Refino · Cubatão - SP",
    metric: "1.000 t · 212.723 H/H · 112 prof.",
    image: "/media/obras/obra-06-tubulacao-isolamento.jpg",
  },
];

export default function HomePage() {
  const { reducedMotion } = useGear();

  return (
    <div className="relative">
      {/* Opening Interactive 3D Industrial Process Skid (igloo.inc style — starts immediately at y=0!) */}
      <IndustrialSkidSection />

      {/* Executive Institutional Overview Section */}
      <section className="border-b border-line bg-transparent py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Authoritative Institutional Positioning */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 text-cyan-dark">
                <span className="h-[2px] w-8 bg-cyan-tech" aria-hidden="true" />
                <span className="font-tech text-xs font-semibold tracking-[0.14em] uppercase">
                  Engenharia Pesada e Soluções Industriais · Araxá - MG
                </span>
              </div>

              <h2 className="mt-4 font-display text-2xl font-extrabold leading-[1.08] tracking-[-0.02em] text-navy uppercase sm:mt-5 sm:text-4xl lg:text-[42px]">
                Do cálculo estrutural à partida assistida da planta.
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-muted sm:mt-5 sm:text-[16px]">
                Com mais de 30 anos de atuação em ambientes industriais severos, a{" "}
                <strong className="font-semibold text-navy">Técnica Brasil - MG Industrial</strong>{" "}
                integra fabricação de spools, caldeiraria pesada, PRFV, usinagem de precisão,
                manutenção e montagens eletromecânicas com conformidade normativa integral em Minas
                Gerais e em todo o Brasil.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
                <Link
                  href="/contato"
                  className="group inline-flex items-center gap-2 border border-navy bg-navy px-5 py-3 font-tech text-[11px] font-semibold tracking-[0.1em] text-white uppercase transition-colors hover:border-cyan-tech hover:bg-navy-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-tech sm:gap-2.5 sm:px-6 sm:py-3.5 sm:text-xs"
                >
                  <span>Solicitar Cotação Técnica</span>
                  <ArrowRight
                    strokeWidth={1.5}
                    className="h-4 w-4 text-cyan-tech transition-transform group-hover:translate-x-0.5"
                  />
                </Link>

                <a
                  href="https://wa.me/5512982063230?text=Ol%C3%A1%2C%20gostaria%20de%20falar%20com%20um%20engenheiro%20da%20T%C3%A9cnica%20Brasil%20-%20MG%20Industrial%20sobre%20um%20escopo%20t%C3%A9cnico."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-cyan-tech bg-white/95 px-4 py-3 font-tech text-[11px] font-semibold tracking-[0.1em] text-navy uppercase transition-colors hover:bg-cyan-tech hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-tech sm:px-5 sm:py-3.5 sm:text-xs"
                >
                  <MessageSquare strokeWidth={1.5} className="h-4 w-4 text-cyan-dark" />
                  <span>Fale com um Engenheiro</span>
                </a>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
                <Link
                  href="/obras"
                  className="inline-flex items-center gap-1 font-tech font-semibold text-ink-muted uppercase transition-colors hover:text-navy"
                >
                  <span>Ver Histórico de Obras</span>
                  <ArrowUpRight strokeWidth={1.5} className="h-3.5 w-3.5 text-cyan-tech" />
                </Link>
                <a
                  href={assetPath("/media/apresentacao-tecnica-brasil-mg.pdf")}
                  download="Apresentacao-Tecnica-Brasil-MG-Industrial.pdf"
                  className="inline-flex items-center gap-1.5 font-tech font-semibold text-ink-muted uppercase transition-colors hover:text-navy"
                >
                  <FileDown strokeWidth={1.5} className="h-3.5 w-3.5 text-cyan-dark" />
                  <span>Apresentação Institucional (PDF)</span>
                </a>
              </div>
            </div>

            {/* Right: Clean Seamless-Loop Brand Animation */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden border border-line bg-white">
                <div className="aspect-[16/10] w-full bg-white">
                  <video
                    src={assetPath("/media/logo-intro.mp4")}
                    autoPlay={!reducedMotion}
                    loop
                    muted
                    playsInline
                    aria-label="Animação institucional da marca Técnica Brasil - MG Industrial"
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 3 Authoritative Performance Indicators */}
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {KEY_FIGURES.map((item) => (
              <div
                key={item.value}
                className="border border-line bg-white/94 p-6 transition-colors hover:border-navy/40"
              >
                <div className="font-display text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
                  {item.value}
                </div>
                <div className="mt-1.5 font-tech text-xs font-semibold tracking-[0.04em] text-cyan-dark uppercase">
                  {item.title}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Umbrella Group Showcase (Compact Home Grid) */}
      <GroupUmbrellaSection mode="compact" />

      {/* Authentic Field Track Record Preview */}
      <section className="border-b border-line bg-transparent py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-tech text-xs font-semibold tracking-[0.14em] text-cyan-dark uppercase">
                Acervo Comprovado em Campo
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.02em] text-navy uppercase sm:text-3xl">
                Grandes contratos executados
              </h2>
            </div>
            <Link
              href="/obras"
              className="inline-flex items-center gap-1.5 font-tech text-xs font-semibold text-navy uppercase hover:text-cyan-dark"
            >
              <span>Ver todas as 10 obras e galeria</span>
              <ArrowUpRight strokeWidth={1.5} className="h-4 w-4 text-cyan-tech" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {FEATURED_WORKS.map((work) => (
              <Link
                key={work.name}
                href="/obras"
                className="group flex flex-col border border-line bg-white/95 transition-colors hover:border-navy"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-navy-deep">
                  <img
                    src={assetPath(work.image)}
                    alt={work.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="font-display text-base font-extrabold text-navy uppercase group-hover:text-cyan-dark">
                      {work.name}
                    </h3>
                    <p className="mt-1 text-xs text-ink-muted">{work.location}</p>
                  </div>
                  <div className="mt-4 border-t border-line pt-3 font-tech text-xs font-semibold text-navy">
                    {work.metric}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Executive Contact Strip */}
      <section className="bg-navy py-14 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <span className="font-tech text-xs font-semibold tracking-[0.14em] text-cyan-tech uppercase">
              Atendimento B2B · Minas Gerais e Brasil
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold uppercase">
              Envie seu escopo técnico para análise da nossa engenharia
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Recebemos desenhos em PDF, DWG e STEP para orçamentação de caldeiraria, usinagem,
              manutenção industrial e montagens eletromecânicas.
            </p>
          </div>

          <Link
            href="/contato"
            className="inline-flex shrink-0 items-center gap-2.5 border border-cyan-tech bg-cyan-tech px-6 py-3.5 font-tech text-xs font-semibold tracking-[0.1em] text-navy uppercase transition-colors hover:border-white hover:bg-white"
          >
            <span>Falar com a Engenharia</span>
            <ArrowRight strokeWidth={1.5} className="h-4 w-4 text-navy" />
          </Link>
        </div>
      </section>
    </div>
  );
}
