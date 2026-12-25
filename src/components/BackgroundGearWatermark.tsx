"use client";

import React from "react";
import { Pause, Play } from "lucide-react";
import { GearViewport3D } from "@/components/GearViewport3D";
import { useGear } from "@/components/GearContext";

/**
 * Refined, understated persistent 3D Gear Background Watermark.
 * Clean rotating 3D brand emblem without artificial HUD clutter,
 * preserving crisp corporate legibility across all pages.
 */
export function BackgroundGearWatermark() {
  const {
    scrollProgressRef,
    scrollVelocityRef,
    pointerRef,
    pointerState,
    activeRouteId,
    darkSurface,
    focusPart,
    targetAngleOffset,
    lockToTargetAngle,
    isPaused,
    reducedMotion,
    watermarkSuppressed,
    togglePause,
  } = useGear();

  return (
    <>
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-0 overflow-hidden transition-colors duration-300 ${
          darkSurface ? "bg-navy" : "bg-white"
        } ${watermarkSuppressed ? "invisible" : "visible"}`}
      >
        <div
          className={`absolute top-1/2 left-1/2 w-[86vmin] max-w-[780px] -translate-x-1/2 -translate-y-1/2 lg:left-[68%] transition-opacity duration-300 ${
            watermarkSuppressed ? "opacity-0" : darkSurface ? "opacity-[0.18]" : "opacity-[0.14]"
          }`}
        >
          <GearViewport3D
            scrollProgressRef={scrollProgressRef}
            scrollVelocityRef={scrollVelocityRef}
            pointerRef={pointerRef}
            pointerState={pointerState}
            activeSection={activeRouteId}
            focusPart={focusPart}
            targetAngleOffset={targetAngleOffset}
            lockToTargetAngle={lockToTargetAngle}
            showHud={false}
            isPaused={isPaused || watermarkSuppressed}
            reducedMotion={reducedMotion}
            darkSurface={darkSurface}
            suspended={watermarkSuppressed}
          />
        </div>
      </div>

      {!reducedMotion && !watermarkSuppressed && (
        <div className="fixed bottom-3 left-3 z-40 sm:bottom-4 sm:left-4">
          <button
            type="button"
            onClick={togglePause}
            aria-label={isPaused ? "Retomar animação da engrenagem de fundo" : "Pausar animação da engrenagem de fundo"}
            className={`inline-flex items-center gap-1.5 border px-2.5 py-1.5 font-tech text-[10px] font-semibold tracking-[0.1em] uppercase backdrop-blur-sm transition-colors focus-visible:outline-2 focus-visible:outline-cyan-tech ${
              darkSurface
                ? "border-white/20 bg-navy-deep/85 text-slate-300 hover:border-cyan-tech hover:text-white"
                : "border-line bg-white/85 text-ink-muted hover:border-navy hover:text-navy"
            }`}
          >
            {isPaused ? (
              <>
                <Play strokeWidth={1.5} className="h-3 w-3 text-cyan-tech" />
                <span className="hidden sm:inline">Retomar</span>
              </>
            ) : (
              <>
                <Pause strokeWidth={1.5} className="h-3 w-3 text-cyan-tech" />
                <span className="hidden sm:inline">Pausar fundo</span>
              </>
            )}
          </button>
        </div>
      )}
    </>
  );
}
