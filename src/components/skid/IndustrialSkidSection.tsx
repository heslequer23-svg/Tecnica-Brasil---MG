"use client";

import React, { Component, Suspense, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Canvas } from "@react-three/fiber";
import { ArrowDown, ArrowUpRight, Layers, Box, Grid3X3 } from "lucide-react";
import { useGear } from "@/components/GearContext";
import {
  SKID_CHAPTERS,
  getActiveSkidChapterIndex,
} from "@/components/skid/skidData";
import {
  IndustrialSkidScene,
  type SkidRenderStyle,
  type SkidViewMode,
} from "@/components/skid/IndustrialSkidScene";

class SkidErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function SkidBlueprintFallback({ activeChapter }: { activeChapter: number }) {
  const ch = SKID_CHAPTERS[activeChapter];
  return (
    <div className="flex h-full w-full items-center justify-center bg-[#07172C] p-6">
      <svg
        viewBox="0 0 800 440"
        className="max-h-[62vh] w-full max-w-3xl"
        fill="none"
        role="img"
        aria-label={`Diagrama técnico do Skid de Processo Integrado — capítulo ${ch.title}`}
      >
        <g stroke="#132B49" strokeWidth="1">
          {Array.from({ length: 11 }).map((_, i) => (
            <line key={`h-${i}`} x1="40" y1={40 + i * 36} x2="760" y2={40 + i * 36} />
          ))}
          {Array.from({ length: 13 }).map((_, i) => (
            <line key={`v-${i}`} x1={40 + i * 60} y1="40" x2={40 + i * 60} y2="400" />
          ))}
        </g>
        {/* 01 Civil Foundation */}
        <rect
          x="150"
          y="330"
          width="500"
          height="42"
          fill="#0B2240"
          stroke={activeChapter === 0 || activeChapter === 6 ? "#00B4E5" : "#475569"}
          strokeWidth={activeChapter === 0 ? "2.5" : "1.2"}
        />
        {/* 02 Steel Frame & PRFV Deck */}
        <rect
          x="190"
          y="140"
          width="420"
          height="190"
          fill="none"
          stroke={activeChapter === 1 || activeChapter === 6 ? "#00B4E5" : "#64748B"}
          strokeWidth={activeChapter === 1 ? "2.5" : "1.2"}
          strokeDasharray="6 4"
        />
        {/* 03 Pipe Spools */}
        <path
          d="M 170 300 L 170 155 L 620 155 L 620 265 L 540 265"
          stroke={activeChapter === 2 || activeChapter === 6 ? "#00B4E5" : "#CBD5E1"}
          strokeWidth={activeChapter === 2 ? "14" : "10"}
          strokeLinecap="square"
        />
        {/* 04 Vessel & Pump */}
        <rect
          x="220"
          y="225"
          width="165"
          height="68"
          rx="0"
          fill="#163357"
          stroke={activeChapter === 3 || activeChapter === 6 ? "#00B4E5" : "#94A3B8"}
          strokeWidth={activeChapter === 3 ? "2.5" : "1.4"}
        />
        {/* 05 4-Gauge Rack */}
        <g stroke={activeChapter === 4 || activeChapter === 6 ? "#00B4E5" : "#CBD5E1"} strokeWidth="1.5">
          {[415, 445, 475, 505].map((cx) => (
            <circle key={cx} cx={cx} cy="215" r="11" fill="#0B2240" />
          ))}
        </g>
        {/* 06 Electrical CCM */}
        <rect
          x="555"
          y="185"
          width="66"
          height="145"
          fill="#0F243F"
          stroke={activeChapter === 5 || activeChapter === 6 ? "#00B4E5" : "#64748B"}
          strokeWidth={activeChapter === 5 ? "2.5" : "1.4"}
        />
        <text x="150" y="395" fill="#00B4E5" fontSize="11" fontFamily="Space Grotesk, sans-serif">
          DIAGRAMA CAD // {ch.tag}
        </text>
      </svg>
    </div>
  );
}

export function IndustrialSkidSection() {
  const { reducedMotion, setWatermarkSuppressed } = useGear();
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const scrollProgressRef = useRef<number>(0);
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const [activeChapterIdx, setActiveChapterIdx] = useState<number>(0);
  const [viewMode, setViewMode] = useState<SkidViewMode>("scroll");
  const [renderStyle, setRenderStyle] = useState<SkidRenderStyle>("metallic");
  const [shouldMountCanvas, setShouldMountCanvas] = useState<boolean>(false);
  const [webglReady, setWebglReady] = useState<boolean>(true);
  const [isMobile, setIsMobile] = useState<boolean>(false);

  // Detect WebGL capability & viewport width once on client
  useEffect(() => {
    try {
      const testCanvas = document.createElement("canvas");
      const gl =
        testCanvas.getContext("webgl2") ||
        testCanvas.getContext("webgl") ||
        testCanvas.getContext("experimental-webgl");
      if (!gl) setWebglReady(false);
    } catch {
      setWebglReady(false);
    }

    const mq = window.matchMedia("(max-width: 767px)");
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Lazy-mount the 3D canvas as user nears the section (keeps Hero LCP instant)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion || !webglReady) return;

    const mountObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldMountCanvas(true);
          mountObserver.disconnect();
        }
      },
      { rootMargin: "550px 0px" }
    );
    mountObserver.observe(el);

    return () => mountObserver.disconnect();
  }, [reducedMotion, webglReady]);

  // Suppress persistent background gear watermark while the dark full-bleed stage fills viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const updateSuppression = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const mostlyCovered = rect.top <= vh * 0.25 && rect.bottom >= vh * 0.4;
      setWatermarkSuppressed(mostlyCovered);
    };

    updateSuppression();
    window.addEventListener("scroll", updateSuppression, { passive: true });
    window.addEventListener("resize", updateSuppression, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateSuppression);
      window.removeEventListener("resize", updateSuppression);
      setWatermarkSuppressed(false);
    };
  }, [setWatermarkSuppressed]);

  // Track section scroll progress via ref (zero React re-renders per pixel!)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    let lastChapter = -1;
    let rafId = 0;

    const compute = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const totalScrollable = Math.max(rect.height - window.innerHeight, 1);
      const raw = THREEClamp01(-rect.top / totalScrollable);
      scrollProgressRef.current = raw;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${raw.toFixed(4)})`;
      }

      if (viewMode === "scroll") {
        const idx = getActiveSkidChapterIndex(raw);
        if (idx !== lastChapter) {
          lastChapter = idx;
          setActiveChapterIdx(idx);
        }
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(compute);
    };

    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [viewMode]);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (reducedMotion) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      pointerRef.current = { x: nx, y: ny };
    },
    [reducedMotion]
  );

  const handleJumpToChapter = useCallback((idx: number) => {
    setViewMode("scroll");
    setActiveChapterIdx(idx);

    const el = sectionRef.current;
    if (!el) return;
    const totalScrollable = Math.max(el.offsetHeight - window.innerHeight, 1);
    const targetProgress = SKID_CHAPTERS[idx].jumpProgress;
    const sectionTop = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: sectionTop + targetProgress * totalScrollable,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, [reducedMotion]);

  const handleSkipStage = useCallback(() => {
    const el = sectionRef.current;
    if (!el) return;
    const targetY = el.getBoundingClientRect().bottom + window.scrollY - 70;
    window.scrollTo({
      top: targetY,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, [reducedMotion]);

  const displayedChapter =
    viewMode === "exploded"
      ? SKID_CHAPTERS[6]
      : viewMode === "assembled"
        ? {
            ...SKID_CHAPTERS[6],
            step: "360°",
            tag: "SKID COMPLETO // MONTADO",
            title: "Integração das 6 Engenharias",
            summary:
              "Civil, estrutura/PRFV, spools, mecânica, automação e elétrica acoplados sob gestão técnica única.",
            standard: "ASME · AWS · ABNT · NRs",
            metric: "Pronto p/ partida",
            href: "/especialidades",
            ctaLabel: "Ver 6 engenharias",
          }
        : SKID_CHAPTERS[activeChapterIdx];

  return (
    <section
      ref={sectionRef}
      id="skid-interativo"
      aria-label="Instalação Industrial Interativa 3D — Skid de Processo Integrado"
      onPointerMove={handlePointerMove}
      className="relative h-[320vh] w-full border-b border-white/10 bg-[#07172C] text-white md:h-[420vh]"
    >
      <div className="sticky top-0 flex h-screen w-full flex-col overflow-hidden bg-[#07172C] pt-18">
        {/* 3D Canvas Stage */}
        <div className="absolute inset-0 pt-18">
          {shouldMountCanvas && webglReady && !reducedMotion ? (
            <SkidErrorBoundary fallback={<SkidBlueprintFallback activeChapter={activeChapterIdx} />}>
              <Canvas
                dpr={isMobile ? [1, 1.5] : [1, 2]}
                camera={{ position: [6.0, 3.3, 7.2], fov: isMobile ? 46 : 36, near: 0.1, far: 60 }}
                gl={{
                  antialias: true,
                  powerPreference: "high-performance",
                  toneMapping: 4, // ACESFilmicToneMapping
                  toneMappingExposure: 1.08,
                }}
                onCreated={({ gl }) => {
                  gl.domElement.addEventListener("webglcontextlost", () => setWebglReady(false));
                }}
              >
                <Suspense fallback={null}>
                  <IndustrialSkidScene
                    scrollProgressRef={scrollProgressRef}
                    pointerRef={pointerRef}
                    viewMode={viewMode}
                    renderStyle={renderStyle}
                    activeChapterIndex={activeChapterIdx}
                  />
                </Suspense>
              </Canvas>
            </SkidErrorBoundary>
          ) : (
            <SkidBlueprintFallback activeChapter={activeChapterIdx} />
          )}
        </div>

        {/* Minimalist Top CAD Bar */}
        <div className="pointer-events-none relative z-10 mx-auto flex w-full max-w-7xl flex-wrap items-start justify-between gap-3 px-4 pt-5 sm:px-6 lg:px-8">
          <div className="pointer-events-auto border-l-2 border-cyan-tech bg-[#07172C]/75 px-3.5 py-2 backdrop-blur-sm">
            <div className="font-tech text-[10px] font-semibold tracking-[0.16em] text-cyan-tech uppercase">
              Skid Modular Interativo · 3D Procedural
            </div>
            <div className="mt-0.5 font-display text-xs font-extrabold tracking-tight text-white uppercase sm:text-sm">
              6 Engenharias · Role para montar e explodir
            </div>
          </div>

          <div className="pointer-events-auto flex flex-wrap items-center gap-1.5">
            {/* View Mode Toggle */}
            <div
              role="group"
              aria-label="Modo de visualização do skid 3D"
              className="flex border border-white/20 bg-[#07172C]/85 backdrop-blur-sm"
            >
              <button
                type="button"
                onClick={() => setViewMode("scroll")}
                className={`px-2.5 py-1.5 font-tech text-[10px] font-semibold tracking-[0.08em] uppercase transition-colors ${
                  viewMode === "scroll"
                    ? "bg-cyan-tech text-navy"
                    : "text-slate-200 hover:text-white"
                }`}
              >
                Scroll
              </button>
              <button
                type="button"
                onClick={() => setViewMode("assembled")}
                className={`inline-flex items-center gap-1 border-l border-white/15 px-2.5 py-1.5 font-tech text-[10px] font-semibold tracking-[0.08em] uppercase transition-colors ${
                  viewMode === "assembled"
                    ? "bg-cyan-tech text-navy"
                    : "text-slate-200 hover:text-white"
                }`}
              >
                <Box strokeWidth={1.5} className="h-3 w-3" aria-hidden="true" />
                <span className="hidden sm:inline">Montado</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("exploded")}
                className={`inline-flex items-center gap-1 border-l border-white/15 px-2.5 py-1.5 font-tech text-[10px] font-semibold tracking-[0.08em] uppercase transition-colors ${
                  viewMode === "exploded"
                    ? "bg-cyan-tech text-navy"
                    : "text-slate-200 hover:text-white"
                }`}
              >
                <Layers strokeWidth={1.5} className="h-3 w-3" aria-hidden="true" />
                <span className="hidden sm:inline">Explodido</span>
              </button>
            </div>

            {/* Metallic vs Blueprint CAD toggle */}
            <button
              type="button"
              onClick={() =>
                setRenderStyle((prev) => (prev === "metallic" ? "blueprint" : "metallic"))
              }
              aria-pressed={renderStyle === "blueprint"}
              className={`inline-flex items-center gap-1.5 border px-2.5 py-1.5 font-tech text-[10px] font-semibold tracking-[0.08em] uppercase backdrop-blur-sm transition-colors ${
                renderStyle === "blueprint"
                  ? "border-cyan-tech bg-cyan-tech text-navy"
                  : "border-white/20 bg-[#07172C]/85 text-slate-200 hover:border-cyan-tech hover:text-white"
              }`}
            >
              <Grid3X3 strokeWidth={1.5} className="h-3 w-3" aria-hidden="true" />
              <span>{renderStyle === "blueprint" ? "Blueprint" : "Metálico"}</span>
            </button>

            <button
              type="button"
              onClick={handleSkipStage}
              className="hidden items-center gap-1 border border-white/20 bg-[#07172C]/85 px-2.5 py-1.5 font-tech text-[10px] font-semibold tracking-[0.08em] text-slate-300 uppercase backdrop-blur-sm transition-colors hover:border-white hover:text-white md:inline-flex"
            >
              <span>Pular</span>
              <ArrowDown strokeWidth={1.5} className="h-3 w-3 text-cyan-tech" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Spacer keeping center viewport unobstructed for the 3D assembly */}
        <div className="flex-1" />

        {/* Bottom Overlay: Active Engineering Story Card + 01-07 Rail */}
        <div className="pointer-events-none relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-between gap-3 px-4 pb-16 sm:px-6 md:flex-row md:items-end md:pb-16 lg:px-8">
          {/* Active Chapter Card */}
          <div className="pointer-events-auto max-w-sm border border-white/15 border-l-2 border-l-cyan-tech bg-[#07172C]/85 p-3.5 backdrop-blur-md sm:p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-tech text-[10px] font-semibold tracking-[0.12em] text-cyan-tech uppercase">
                {displayedChapter.step} // {displayedChapter.tag}
              </span>
              <span className="hidden font-tech text-[10px] text-slate-300 uppercase sm:inline">
                {displayedChapter.metric}
              </span>
            </div>
            <h2 className="mt-1.5 font-display text-base font-extrabold tracking-tight text-white uppercase sm:text-lg">
              {displayedChapter.title}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              {displayedChapter.summary}
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2.5">
              <span className="font-tech text-[10px] font-medium text-slate-300">
                {displayedChapter.standard}
              </span>
              <Link
                href={displayedChapter.href}
                className="inline-flex items-center gap-1 font-tech text-[11px] font-semibold text-cyan-tech uppercase transition-colors hover:text-white"
              >
                <span>{displayedChapter.ctaLabel}</span>
                <ArrowUpRight strokeWidth={1.5} className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Chapter Step Rail (01 - 07) */}
          <nav
            aria-label="Capítulos da montagem do skid 3D"
            className="pointer-events-auto flex flex-wrap gap-1 border border-white/15 bg-[#07172C]/85 p-1.5 backdrop-blur-md"
          >
            {SKID_CHAPTERS.map((ch, idx) => {
              const isActive =
                viewMode === "exploded"
                  ? idx === 6
                  : viewMode === "assembled"
                    ? idx === 5
                    : idx === activeChapterIdx;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => handleJumpToChapter(idx)}
                  aria-current={isActive ? "step" : undefined}
                  aria-label={`Capítulo ${ch.step}: ${ch.title}`}
                  className={`min-w-[36px] border px-2 py-1.5 font-tech text-[11px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-cyan-tech ${
                    isActive
                      ? "border-cyan-tech bg-cyan-tech text-navy"
                      : "border-transparent bg-white/5 text-slate-300 hover:border-white/30 hover:text-white"
                  }`}
                >
                  {ch.step}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Hairline Scroll Progress Track */}
        <div className="absolute right-0 bottom-0 left-0 h-[2px] bg-white/10" aria-hidden="true">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-cyan-tech"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </div>
    </section>
  );
}

function THREEClamp01(n: number): number {
  if (n < 0) return 0;
  if (n > 1) return 1;
  return n;
}
