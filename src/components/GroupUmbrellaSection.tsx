"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useGear } from "@/components/GearContext";
import { DIVISIONS } from "@/data/divisions";
import { assetPath } from "@/lib/assets";

interface GroupUmbrellaSectionProps {
  showLogoShowcase?: boolean;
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

export function GroupUmbrellaSection({
  showLogoShowcase = false,
}: GroupUmbrellaSectionProps) {
  const { reducedMotion } = useGear();

  return (
    <section className="border-b border-line bg-surface-tech/75 py-16 lg:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Clean Editorial Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="font-tech text-xs font-semibold tracking-[0.14em] text-cyan-dark uppercase">
              Grupo Técnica Brasil - MG Corporativo
            </span>
            <h2 className="mt-2.5 font-display text-2xl font-extrabold tracking-[-0.02em] text-navy uppercase sm:text-3xl">
              Estrutura guarda-chuva com seis unidades de engenharia
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-ink-muted">
              Muito além de uma única frente fabril, integramos seis unidades técnicas
              especializadas sob gestão unificada. Acesse qualquer divisão para ver escopo,
              normas e entregas.
            </p>
          </div>
        </div>

        {/* Continuous Loop Umbrella Organogram Video + 6 Dedicated Division Links */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col border border-line bg-white lg:col-span-5">
            <div className="flex flex-1 items-center justify-center overflow-hidden bg-white p-2">
              <video
                src={assetPath("/media/grupo-corporativo.mp4")}
                autoPlay={!reducedMotion}
                loop
                muted
                playsInline
                aria-label="Organograma animado do Grupo Técnica Brasil - MG Corporativo e suas seis unidades"
                className="h-full min-h-[240px] w-full object-contain"
              />
            </div>
            <div className="border-t border-line bg-surface-tech px-5 py-3.5 text-xs text-ink-muted">
              Atuação multidisciplinar com um único ponto de responsabilidade técnica.
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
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
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted">{div.tagline}.</p>
                </div>
                <div className="mt-4 border-t border-line pt-2.5 font-tech text-[11px] font-semibold text-navy uppercase group-hover:text-cyan-dark">
                  Acessar unidade
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Official Engineering Front Logos (each linking to its dedicated page) */}
        {showLogoShowcase && (
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {OFFICIAL_DIVISION_LOGOS.map((item) => (
              <Link
                key={item.slug}
                href={`/divisoes/${item.slug}`}
                className="group border border-line bg-white p-5 transition-colors hover:border-navy"
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-white">
                  <img
                    src={assetPath(item.src)}
                    alt={item.label}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-line pt-3 font-tech text-xs font-semibold text-navy uppercase group-hover:text-cyan-dark">
                  <span>{item.label}</span>
                  <ArrowUpRight strokeWidth={1.5} className="h-3.5 w-3.5 text-cyan-tech" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
