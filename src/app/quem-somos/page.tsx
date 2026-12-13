"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Hexagon, Triangle, Cog, Play, X, ArrowRight } from "lucide-react";
import { useGear } from "@/components/GearContext";
import { MECHANICAL_EASE } from "@/lib/motion";
import { assetPath } from "@/lib/assets";

const PILLARS = [
  {
    code: "EL-01",
    title: "Núcleo Hexagonal",
    subtitle: "Fixação e Precisão Dimensional",
    description:
      "O hexágono negativo central traduz elementos de fixação de alta resistência e rigor metrológico. Representa tolerâncias dimensionais controladas, inspeção técnica rigorosa e rastreabilidade completa em cada componente entregue.",
    specs: ["Tolerância ±0,01 mm", "Controle Metrológico", "Fixação de Alta Resistência"],
    icon: Hexagon,
  },
  {
    code: "EL-02",
    title: "Rotor Trilateral",
    subtitle: "Força Motriz e Rigidez Estrutural",
    description:
      "Três vigas angulares entrelaçadas em simetria de 120° sintetizam a rigidez indeformável de treliças pesadas e o torque de máquinas rotativas. Reflete nossa solidez construtiva para operar sob cargas extremas e regimes severos.",
    specs: ["Estruturas Pesadas", "Cálculo & Rigidez Estrutural", "Ambientes Industriais Severos"],
    icon: Triangle,
  },
  {
    code: "EL-03",
    title: "Engrenagem Industrial",
    subtitle: "Mecânica, Transmissão e Continuidade",
    description:
      "A engrenagem circular de 12 dentes em Azul-Ciano Técnico ancora a marca nos fundamentos da engenharia mecânica e eletromecânica: disponibilidade operacional, sincronia em paradas programadas e confiabilidade de longo prazo.",
    specs: ["Transmissão de Potência", "Disponibilidade de Ativos", "Operação Contínua"],
    icon: Cog,
  },
];

const GROUP_DIVISIONS = [
  { code: "DIV-01", name: "INDUSTRIAL", active: true },
  { code: "DIV-02", name: "MANUTENÇÃO", active: false },
  { code: "DIV-03", name: "AUTOMAÇÃO", active: false },
  { code: "DIV-04", name: "CIVIL", active: false },
  { code: "DIV-05", name: "ELÉTRICA", active: false },
  { code: "DIV-06", name: "MECÂNICA", active: false },
];

export default function QuemSomosPage() {
  const { reducedMotion } = useGear();
  const [showEcosystemVideo, setShowEcosystemVideo] = useState(false);

  return (
    <div className="bg-surface-tech/80 backdrop-blur-[1px] py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="grid grid-cols-1 gap-8 border-b border-line pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 font-tech text-xs font-semibold tracking-[0.16em] text-cyan-dark uppercase">
              <span>01 // QUEM SOMOS</span>
              <span className="h-[1px] w-12 bg-cyan-tech" aria-hidden="true" />
            </div>
            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.02em] text-navy uppercase sm:text-4xl">
              MAIS DE 30 ANOS DE ENGENHARIA PESADA EM AMBIENTES SEVEROS
            </h1>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-ink-muted">
              Sediada em <strong className="font-semibold text-navy">Araxá - MG</strong> e com
              atuação nacional, a{" "}
              <strong className="font-semibold text-navy">Técnica Brasil - MG Industrial</strong>{" "}
              reúne mais de três décadas de experiência técnica na resolução de demandas
              industriais de alta criticidade — combinando engenharia de campo, disciplina
              normativa e precisão dimensional.
            </p>
          </div>
        </div>

        {/* Institutional History & Positioning Grid */}
        <div className="mt-10 grid grid-cols-1 border-t border-l border-line lg:grid-cols-3">
          <div className="border-r border-b border-line bg-white/92 p-7">
            <div className="font-tech text-[11px] font-semibold tracking-[0.14em] text-cyan-dark uppercase">
              TRAJETÓRIA // +30 ANOS
            </div>
            <h2 className="mt-3 font-display text-lg font-extrabold text-navy uppercase">
              EXPERIÊNCIA EM OPERAÇÕES CRÍTICAS
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Atuação direta em plantas industriais de regime contínuo, paradas programadas de alta
              complexidade, fabricação de conjuntos pesados e recuperação mecânica com rigor de
              prazo e segurança.
            </p>
          </div>

          <div className="border-r border-b border-line bg-white/92 p-7">
            <div className="font-tech text-[11px] font-semibold tracking-[0.14em] text-cyan-dark uppercase">
              POSICIONAMENTO TÉCNICO
            </div>
            <h2 className="mt-3 font-display text-lg font-extrabold text-navy uppercase">
              RIGOR NORMATIVO DE PONTA A PONTA
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Cada projeto segue especificações dimensionais exatas, controle metrológico,
              rastreabilidade de materiais e conformidade integral às normas ABNT, ASME, AWS, ISO
              e NRs.
            </p>
          </div>

          <div className="border-r border-b border-line bg-white/92 p-7">
            <div className="font-tech text-[11px] font-semibold tracking-[0.14em] text-cyan-dark uppercase">
              BASE ESTRATÉGICA
            </div>
            <h2 className="mt-3 font-display text-lg font-extrabold text-navy uppercase">
              ARAXÁ - MG &amp; COBERTURA NACIONAL
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Estrutura matriz instalada na Vila Fertiza em Araxá - MG (CNPJ 70.204.766/0001-73),
              atendendo polos de mineração, siderurgia, energia e indústrias em todo o país.
            </p>
          </div>
        </div>

        {/* Anatomy of the Official Emblem */}
        <div className="mt-14">
          <div className="border-b border-line pb-5">
            <div className="font-tech text-xs font-semibold tracking-[0.16em] text-cyan-dark uppercase">
              ANATOMIA TÉCNICA DO EMBLEMA
            </div>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.02em] text-navy uppercase">
              OS TRÊS PILARES ESTRUTURAIS DA MARCA
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 border-t border-l border-line lg:grid-cols-3">
            {PILLARS.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <motion.article
                  key={pillar.code}
                  initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: index * 0.06, ease: MECHANICAL_EASE }}
                  className="flex flex-col justify-between border-r border-b border-line bg-white/92 p-7"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-line pb-3.5 font-tech text-[11px] font-semibold tracking-[0.14em] text-cyan-dark uppercase">
                      <span>{pillar.code}</span>
                      <Icon strokeWidth={1.5} className="h-4 w-4 text-navy" />
                    </div>
                    <h3 className="mt-5 font-display text-lg font-extrabold tracking-tight text-navy uppercase">
                      {pillar.title}
                    </h3>
                    <p className="mt-0.5 font-tech text-xs font-semibold tracking-[0.1em] text-cyan-dark uppercase">
                      {pillar.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-4">
                    {pillar.specs.map((spec) => (
                      <span
                        key={spec}
                        className="border border-line bg-surface-tech px-2.5 py-1 font-tech text-[11px] font-semibold tracking-[0.06em] text-navy"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Corporate Ecosystem Strip */}
        <div className="mt-14 border border-line bg-white/95">
          <div className="flex flex-col items-start justify-between gap-4 border-b border-line px-6 py-4 sm:flex-row sm:items-center">
            <div>
              <div className="font-tech text-[11px] font-semibold tracking-[0.14em] text-cyan-dark uppercase">
                ECOSSISTEMA CORPORATIVO // GRUPO TÉCNICA BRASIL - MG
              </div>
              <p className="mt-1 text-sm text-ink-muted">
                Integração multidisciplinar entre seis frentes técnicas para entrega industrial
                completa.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowEcosystemVideo((v) => !v)}
              className="inline-flex items-center gap-2 border border-navy bg-navy px-4 py-2 font-tech text-[11px] font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:border-cyan-tech hover:bg-navy-muted"
            >
              {showEcosystemVideo ? (
                <>
                  <X strokeWidth={1.5} className="h-3.5 w-3.5 text-cyan-tech" />
                  <span>OCULTAR VÍDEO CORPORATIVO</span>
                </>
              ) : (
                <>
                  <Play strokeWidth={1.5} className="h-3.5 w-3.5 text-cyan-tech" />
                  <span>VER ECOSSISTEMA EM VÍDEO</span>
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-2 divide-x divide-y divide-line sm:grid-cols-3 lg:grid-cols-6 lg:divide-y-0">
            {GROUP_DIVISIONS.map((div) => (
              <div
                key={div.code}
                className={`px-5 py-4 ${div.active ? "bg-navy text-white" : "bg-white text-navy"}`}
              >
                <div
                  className={`font-tech text-[10px] font-semibold tracking-[0.14em] ${
                    div.active ? "text-cyan-tech" : "text-ink-muted"
                  }`}
                >
                  {div.code}
                </div>
                <div className="mt-1 font-display text-sm font-extrabold tracking-[0.04em] uppercase">
                  {div.name}
                </div>
              </div>
            ))}
          </div>

          {showEcosystemVideo && (
            <div className="border-t border-line bg-surface-tech p-4 sm:p-6">
              <div className="mx-auto max-w-3xl border border-line bg-white">
                <video
                  src={assetPath("/media/grupo-corporativo.mp4")}
                  controls
                  autoPlay
                  muted
                  playsInline
                  className="aspect-video w-full object-contain"
                />
              </div>
            </div>
          )}
        </div>

        {/* Next Route CTA */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border border-line bg-white/95 p-6 sm:flex-row sm:items-center">
          <div>
            <div className="font-tech text-[11px] font-semibold tracking-[0.14em] text-cyan-dark uppercase">
              PRÓXIMA ETAPA // 02. ESPECIALIDADES
            </div>
            <p className="mt-1 text-sm text-ink-muted">
              Conheça nossos quatro módulos técnicos de Usinagem, Caldeiraria, Manutenção e
              Montagens.
            </p>
          </div>
          <Link
            href="/especialidades"
            className="inline-flex items-center gap-2 border border-navy bg-navy px-5 py-3 font-tech text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:border-cyan-tech hover:bg-navy-muted"
          >
            <span>VER ESPECIALIDADES</span>
            <ArrowRight strokeWidth={1.5} className="h-4 w-4 text-cyan-tech" />
          </Link>
        </div>
      </div>
    </div>
  );
}
