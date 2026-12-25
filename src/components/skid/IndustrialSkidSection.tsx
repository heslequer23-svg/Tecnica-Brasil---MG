"use client";

import React, { Component, Suspense, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Canvas } from "@react-three/fiber";
import { ArrowDown, ArrowUpRight, Layers, Box, Grid3X3, Play, Pause } from "lucide-react";
import { useGear } from "@/components/GearContext";
import { SKID_CHAPTERS } from "@/components/skid/skidData";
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
  const ch = SKID_CHAPTERS[activeChapter] || SKID_CHAPTERS[0];
  return (
    <div className="flex h-full w-full items-center justify-center bg-[#07172C] p-6">
      <svg
        viewBox="0 0 800 440"
        className="max-h-[62vh] w-full max-w-3xl"
        fill="none"
        role="img"
        aria-label={`Diagrama técnico do Skid de Processo Integrado — ${ch.title}`}
      >
        <g stroke="#132B49" strokeWidth="1">
          {Array.from({ length: 11 }).map((_, i) => (
            <line key={`h-${i}`} x1="40" y1={40 + i * 36} x2="760" y2={40 + i * 36} />
          ))}
          {Array.from({ length: 13 }).map((_, i) => (
            <line key={`v-${i}`} x1={40 + i * 60} y1="40" x2={40 + i * 60} y2="400" />
          ))}
        </g>
        <rect
          x="150"
          y="330"
          width="500"
          height="42"
          fill="#0B2240"
          stroke={activeChapter === 1 || activeChapter === 0 || activeChapter === 7 ? "#00B4E5" : "#475569"}
          strokeWidth={activeChapter === 1 ? "2.5" : "1.2"}
        />
        <rect
          x="190"
          y="140"
          width="420"
          height="190"
          fill="none"
          stroke={activeChapter === 2 || activeChapter === 0 || activeChapter === 7 ? "#00B4E5" : "#64748B"}
          strokeWidth={activeChapter === 2 ? "2.5" : "1.2"}
          strokeDasharray="6 4"
        />
        <path
          d="M 170 300 L 170 155 L 620 155 L 620 265 L 540 265"
          stroke={activeChapter === 3 || activeChapter === 0 || activeChapter === 7 ? "#00B4E5" : "#CBD5E1"}
          strokeWidth={activeChapter === 3 ? "14" : "10"}
          strokeLinecap="square"
        />
        <rect
          x="220"
          y="225"
          width="165"
          height="68"
          fill="#163357"
          stroke={activeChapter === 4 || activeChapter === 0 || activeChapter === 7 ? "#00B4E5" : "#94A3B8"}
          strokeWidth={activeChapter === 4 ? "2.5" : "1.4"}
        />
        <g stroke={activeChapter === 5 || activeChapter === 0 || activeChapter === 7 ? "#00B4E5" : "#CBD5E1"} strokeWidth="1.5">
          {[415, 445, 475, 505].map((cx) => (
            <circle key={cx} cx={cx} cy="215" r="11" fill="#0B2240" />
          ))}
        </g>
        <rect
          x="555"
          y="185"
          width="66"
          height="145"
          fill="#0F243F"
          stroke={activeChapter === 6 || activeChapter === 0 || activeChapter === 7 ? "#00B4E5" : "#64748B"}
          strokeWidth={activeChapter === 6 ? "2.5" : "1.4"}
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
  const progressRef = useRef<number>(0);
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const [activeChapterIdx, setActiveChapterIdx] = useState<number>(reducedMotion ? 0 : 1);
  const [manualChapterIdx, setManualChapterIdx] = useState<number>(0);
  const [viewMode, setViewMode] = useState<SkidViewMode>(reducedMotion ? "assembled" : "auto");
  const [isPlaying, setIsPlaying] = useState<boolean>(!reducedMotion);
  const [renderStyle, setRenderStyle] = useState<SkidRenderStyle>("metallic");
  const [webglReady, setWebglReady] = useState<boolean>(true);
  const [isMobile, setIsMobile] = useState<boolean>(false);

  // Sync reducedMotion changes cleanly
  useEffect(() => {
    if (reducedMotion) {
      setViewMode("assembled");
      setIsPlaying(false);
      setActiveChapterIdx(0);
    }
  }, [reducedMotion]);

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

  // Suppress persistent background gear watermark while the opening 3D stage fills viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const updateSuppression = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const mostlyCovered = rect.top <= vh * 0.25 && rect.bottom >= vh * 0.35;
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

  const handleAutoChapterChange = useCallback((idx: number) => {
    setActiveChapterIdx(idx);
  }, []);

  // Clicking any module (00-07) switches cleanly to manual inspection of that module
  const handleSelectModule = useCallback((idx: number) => {
    setViewMode("manual");
    setIsPlaying(false);
    setManualChapterIdx(idx);
    setActiveChapterIdx(idx);
  }, []);

  const handleToggleAutoPlay = useCallback(() => {
    if (viewMode === "auto" && isPlaying) {
      setIsPlaying(false);
    } else {
      setViewMode("auto");
      setIsPlaying(true);
    }
  }, [viewMode, isPlaying]);

  const handleSetAssembled = useCallback(() => {
    setViewMode("assembled");
    setIsPlaying(false);
    setManualChapterIdx(0);
    setActiveChapterIdx(0);
  }, []);

  const handleSetExploded = useCallback(() => {
    setViewMode("exploded");
    setIsPlaying(false);
    setManualChapterIdx(7);
    setActiveChapterIdx(7);
  }, []);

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
      ? SKID_CHAPTERS[7]
      : viewMode === "assembled"
        ? SKID_CHAPTERS[0]
        : SKID_CHAPTERS[activeChapterIdx] || SKID_CHAPTERS[0];

  const isAutoActive = viewMode === "auto" && isPlaying;

  return (
    <section
      ref={sectionRef}
      id="skid-interativo"
      aria-label="Apresentação 3D automática do Skid de Processo Integrado"
      onPointerMove={handlePointerMove}
      className="relative flex h-[calc(100vh-4.5rem)] w-full flex-col overflow-hidden border-b border-white/10 bg-[#07172C] text-white"
    >
      {/* 3D Canvas Stage */}
      <div className="absolute inset-0">
        {webglReady && !reducedMotion ? (
          <SkidErrorBoundary fallback={<SkidBlueprintFallback activeChapter={activeChapterIdx} />}>
            <Canvas
              dpr={isMobile ? [1, 1.5] : [1, 2]}
              camera={{ position: [6.05, 3.55, 7.6], fov: isMobile ? 48 : 36, near: 0.1, far: 60 }}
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
                  progressRef={progressRef}
                  progressBarRef={progressBarRef}
                  pointerRef={pointerRef}
                  viewMode={viewMode}
                  isPlaying={isPlaying}
                  manualChapterIdx={manualChapterIdx}
                  renderStyle={renderStyle}
                  activeChapterIndex={activeChapterIdx}
                  onAutoChapterChange={handleAutoChapterChange}
                />
              </Suspense>
            </Canvas>
          </SkidErrorBoundary>
        ) : (
          <SkidBlueprintFallback activeChapter={activeChapterIdx} />
        )}
      </div>

      {/* Minimalist Top CAD Bar */}
      <div className="pointer-events-none relative z-10 mx-auto flex w-full max-w-7xl flex-wrap items-start justify-between gap-2.5 px-4 pt-4 sm:px-6 sm:pt-5 lg:px-8">
        <div className="pointer-events-auto border-l-2 border-cyan-tech bg-[#07172C]/75 px-3.5 py-2 backdrop-blur-sm">
          <div className="flex items-center gap-2 font-tech text-[10px] font-semibold tracking-[0.16em] text-cyan-tech uppercase">
            <span>Técnica Brasil - MG · Skid 3D</span>
            {isAutoActive && (
              <span className="border border-cyan-tech/60 px-1.5 py-0.5 text-[9px] text-white">
                AUTO
              </span>
            )}
          </div>
          <div className="mt-0.5 font-display text-xs font-extrabold tracking-tight text-white uppercase sm:text-sm">
            {isAutoActive
              ? "Montagem automática · Clique 00–07 para inspecionar"
              : "Modo manual · Clique Auto para retomar a animação"}
          </div>
        </div>

        <div className="pointer-events-auto flex flex-wrap items-center gap-1.5">
          {/* Play / Pause Auto + Quick Presets */}
          <div
            role="group"
            aria-label="Controles de reprodução do skid 3D"
            className="flex border border-white/20 bg-[#07172C]/85 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={handleToggleAutoPlay}
              aria-pressed={isAutoActive}
              aria-label={isAutoActive ? "Pausar montagem automática" : "Iniciar montagem automática"}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 font-tech text-[10px] font-semibold tracking-[0.08em] uppercase transition-colors ${
                isAutoActive
                  ? "bg-cyan-tech text-navy"
                  : "text-slate-200 hover:text-white"
              }`}
            >
              {isAutoActive ? (
                <>
                  <Pause strokeWidth={1.5} className="h-3 w-3" aria-hidden="true" />
                  <span>Auto</span>
                </>
              ) : (
                <>
                  <Play strokeWidth={1.5} className="h-3 w-3" aria-hidden="true" />
                  <span>Auto</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleSetAssembled}
              aria-pressed={viewMode === "assembled"}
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
              onClick={handleSetExploded}
              aria-pressed={viewMode === "exploded"}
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
            <span>Explorar</span>
            <ArrowDown strokeWidth={1.5} className="h-3 w-3 text-cyan-tech" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Spacer keeping center viewport unobstructed for the 3D assembly */}
      <div className="flex-1" />

      {/* Bottom Overlay: Active Engineering Story Card + Manual Module Rail (00-07) */}
      <div className="pointer-events-none relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-between gap-2.5 px-4 pb-16 sm:px-6 md:flex-row md:items-end md:pb-16 lg:px-8">
        {/* Active Chapter Card */}
        <div className="pointer-events-auto max-w-md border border-white/15 border-l-2 border-l-cyan-tech bg-[#07172C]/85 p-3.5 backdrop-blur-md sm:p-4">
          <div className="flex items-center justify-between gap-3">
            <span className="truncate font-tech text-[10px] font-semibold tracking-[0.12em] text-cyan-tech uppercase">
              {displayedChapter.step} // {displayedChapter.tag}
            </span>
            <span className="hidden shrink-0 whitespace-nowrap font-tech text-[10px] text-slate-300 uppercase sm:inline">
              {displayedChapter.metric}
            </span>
          </div>
          <h1 className="mt-1.5 font-display text-base font-extrabold tracking-tight text-white uppercase sm:text-lg">
            {displayedChapter.title}
          </h1>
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

        {/* Manual Module Inspection Rail (00 - 07) */}
        <nav
          aria-label="Selecionar módulo manualmente"
          className="pointer-events-auto flex flex-wrap gap-1 border border-white/15 bg-[#07172C]/85 p-1.5 backdrop-blur-md"
        >
          {SKID_CHAPTERS.map((ch, idx) => {
            const isActive =
              viewMode === "exploded"
                ? idx === 7
                : viewMode === "assembled"
                  ? idx === 0
                  : idx === activeChapterIdx;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => handleSelectModule(idx)}
                aria-current={isActive ? "step" : undefined}
                aria-label={`Inspecionar módulo ${ch.step}: ${ch.title}`}
                className={`min-w-[30px] border px-1.5 py-1.5 font-tech text-[11px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-cyan-tech sm:min-w-[34px] sm:px-2 ${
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

      {/* Hairline Video Progress Timeline */}
      <div className="absolute right-0 bottom-0 left-0 h-[3px] bg-white/10" aria-hidden="true">
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-cyan-tech"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
    </section>
  );
}
