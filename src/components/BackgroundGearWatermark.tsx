"use client";

import React from "react";
import { Pause, Play } from "lucide-react";
import { GearViewport3D } from "@/components/GearViewport3D";
import { useGear } from "@/components/GearContext";

/**
 * Persistent full-viewport 3D Gear Background Watermark.
 * Mounted once in the root layout so it stays continuously alive across all routes,
 * rotating gently in idle and accelerating smoothly in sync with page scroll.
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
    hudTopLabel,
    hudBottomLabel,
    isPaused,
    reducedMotion,
    togglePause,
  } = useGear();

  return (
    <>
      {/* Fixed persistent 3D Watermark Layer behind page content */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-0 overflow-hidden transition-colors duration-300 ${
          darkSurface ? "bg-navy cad-grid-dark" : "bg-white cad-grid-light"
        }`}
      >
        <div
          className={`absolute top-1/2 left-1/2 w-[90vmin] max-w-[820px] -translate-x-1/2 -translate-y-1/2 lg:left-[62%] transition-opacity duration-300 ${
            darkSurface ? "opacity-[0.34]" : "opacity-[0.30]"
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
            topLeftLabel={hudTopLabel}
            bottomLeftLabel={hudBottomLabel}
            isPaused={isPaused}
            reducedMotion={reducedMotion}
            darkSurface={darkSurface}
          />
        </div>
      </div>

      {/* Subtle corner motion control (WCAG 2.2.2 Pause / Resume persistent background animation) */}
      {!reducedMotion && (
        <div className="fixed right-4 bottom-4 z-40">
          <button
            type="button"
            onClick={togglePause}
            className={`inline-flex items-center gap-1.5 border px-2.5 py-1.5 font-tech text-[10px] font-semibold tracking-[0.12em] uppercase backdrop-blur-sm transition-colors focus-visible:outline-2 focus-visible:outline-cyan-tech ${
              darkSurface
                ? "border-white/20 bg-navy-deep/90 text-slate-200 hover:border-cyan-tech hover:text-white"
                : "border-line bg-white/90 text-navy hover:border-cyan-tech"
            }`}
          >
            {isPaused ? (
              <>
                <Play strokeWidth={1.5} className="h-3 w-3 text-cyan-tech" />
                <span>RETOMAR 3D</span>
              </>
            ) : (
              <>
                <Pause strokeWidth={1.5} className="h-3 w-3 text-cyan-tech" />
                <span>PAUSAR 3D</span>
              </>
            )}
          </button>
        </div>
      )}
    </>
  );
}
