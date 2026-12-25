"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useGear } from "@/components/GearContext";
import { DIVISIONS } from "@/data/divisions";
import { assetPath } from "@/lib/assets";

interface GroupUmbrellaSectionProps {
  mode?: "compact" | "institutional";
}

const OFFICIAL_DIVISION_LOGOS = [
  {
    slug: "industrial",
    label: "Técnica Brasil - MG Industrial",
    src: "/media/logo-engenharia-industrial.jpg",
  },
  {
    slug: "eletrica",
    label: "Técnica Brasil - MG Elétrica",
    src: "/media/logo-engenharia-eletrica.jpg",
  },
  {
    slug: "mecanica",
    label: "Técnica Brasil - MG Mecânica",
    src: "/media/logo-engenharia-mecanica.jpg",
  },
];

export function GroupUmbrellaSection({ mode = "compact" }: GroupUmbrellaSectionProps) {
  const { reducedMotion } = useGear();

  if (mode === "institutional") {
    return (
      <section className="border-b border-line bg-surface-tech/75 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <span className="font-tech text-xs font-semibold tracking-[0.14em] text-cyan-dark uppercase">
                Grupo Técnica Brasil - MG Corporativo
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.02em] text-navy uppercase sm:text-3xl">
                Estrutura guarda-chuva e selos oficiais
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-ink-muted">
                Seis divisões especializadas sob um único ponto de responsabilidade técnica e
                gestão integrada em Araxá - MG com atuação nacional.
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
            <div className="flex flex-col border border-line bg-white lg:col-span-5">
              <div className="flex flex-1 items-center justify-center overflow-hidden bg-white p-2">
                <video
                  src={assetPath("/media/grupo-corporativo.mp4")}
                  autoPlay={!reducedMotion}
                  loop
                  muted
                  playsInline
                  aria-label="Organograma animado do Grupo Técnica Brasil - MG Corporativo e suas seis unidades"
                  className="h-full min-h-[220px] w-full object-contain"
                />
              </div>
              <div className="border-t border-line bg-surface-tech px-5 py-3 text-xs text-ink-muted">
                Organograma corporativo das seis unidades de engenharia.
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 lg:col-span-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {OFFICIAL_DIVISION_LOGOS.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/divisoes/${item.slug}`}
                    className="group flex flex-col justify-between border border-line bg-white p-4 transition-colors hover:border-navy"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-white">
                      <img
                        src={assetPath(item.src)}
                        alt={item.label}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="mt-3 flex items-center justify-between border-t border-line pt-2.5 font-tech text-[11px] font-semibold text-navy uppercase group-hover:text-cyan-dark">
                      <span className="truncate">{item.label.replace("Técnica Brasil - MG ", "")}</span>
                      <ArrowUpRight strokeWidth={1.5} className="h-3.5 w-3.5 shrink-0 text-cyan-tech" />
                    </div>
                  </Link>
                ))}
              </div>

              <div className="border border-line bg-white p-5">
                <div className="font-tech text-[11px] font-semibold tracking-[0.12em] text-cyan-dark uppercase">
                  Acesso direto às 6 unidades
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {DIVISIONS.map((div) => (
                    <Link
                      key={div.slug}
                      href={`/divisoes/${div.slug}`}
                      className="inline-flex items-center gap-1.5 border border-line bg-surface-tech px-3 py-1.5 font-tech text-xs font-semibold text-navy uppercase transition-colors hover:border-navy hover:bg-navy hover:text-white"
                    >
                      <span>{div.shortName}</span>
                      <ArrowUpRight strokeWidth={1.5} className="h-3 w-3 text-cyan-tech" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="border-b border-line bg-surface-tech/75 py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-tech text-xs font-semibold tracking-[0.14em] text-cyan-dark uppercase">
              Grupo Técnica Brasil - MG · 6 Unidades
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.02em] text-navy uppercase sm:text-3xl">
              Engenharias integradas sob uma única gestão
            </h2>
          </div>

          <Link
            href="/quem-somos"
            className="inline-flex items-center gap-1.5 font-tech text-xs font-semibold text-navy uppercase hover:text-cyan-dark"
          >
            <span>Conhecer a estrutura do grupo</span>
            <ArrowUpRight strokeWidth={1.5} className="h-4 w-4 text-cyan-tech" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DIVISIONS.map((div) => (
            <Link
              key={div.slug}
              href={`/divisoes/${div.slug}`}
              className="group flex flex-col justify-between border border-line bg-white/95 p-5 transition-colors duration-200 hover:border-navy"
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-extrabold tracking-tight text-navy uppercase group-hover:text-cyan-dark">
                    {div.shortName}
                  </h3>
                  <ArrowUpRight
                    strokeWidth={1.5}
                    className="h-4 w-4 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-tech"
                  />
                </div>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink-muted">
                  {div.tagline}.
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-line pt-2.5 font-tech text-[11px] font-semibold uppercase">
                <span className="text-navy group-hover:text-cyan-dark">Acessar unidade</span>
                <span className="text-cyan-dark">{div.featuredMetric.value}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
