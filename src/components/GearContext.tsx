"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import type { ActiveSectionId, EmblemFocusPart } from "@/lib/motion";

interface GearContextValue {
  scrollProgressRef: React.MutableRefObject<number>;
  scrollVelocityRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  pointerState: { x: number; y: number };
  scrollPercent: number;
  activeRouteId: ActiveSectionId;
  darkSurface: boolean;
  focusPart: EmblemFocusPart;
  targetAngleOffset: number;
  lockToTargetAngle: boolean;
  hudTopLabel?: string;
  hudBottomLabel?: string;
  isPaused: boolean;
  reducedMotion: boolean;
  watermarkSuppressed: boolean;
  setGearFocus: (opts: {
    focusPart?: EmblemFocusPart;
    angleOffset?: number;
    lock?: boolean;
    topLabel?: string;
    bottomLabel?: string;
  }) => void;
  resetGearFocus: () => void;
  togglePause: () => void;
  setWatermarkSuppressed: (suppressed: boolean) => void;
}

const GearContext = createContext<GearContextValue | null>(null);

function routeToSectionId(pathname: string): ActiveSectionId {
  if (pathname.startsWith("/quem-somos")) return "quem-somos";
  if (pathname.startsWith("/divisoes")) return "divisoes";
  if (pathname.startsWith("/especialidades")) return "especialidades";
  if (pathname.startsWith("/setores")) return "setores";
  if (pathname.startsWith("/obras")) return "obras";
  if (pathname.startsWith("/contato")) return "contato";
  if (pathname.startsWith("/privacidade")) return "privacidade";
  if (pathname.startsWith("/termos")) return "termos";
  return "hero";
}

export function GearProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const activeRouteId = routeToSectionId(pathname);
  const darkSurface = activeRouteId === "setores";

  const scrollProgressRef = useRef<number>(0);
  const scrollVelocityRef = useRef<number>(0);
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const [pointerState, setPointerState] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [scrollPercent, setScrollPercent] = useState<number>(0);
  const [focusPart, setFocusPart] = useState<EmblemFocusPart>("all");
  const [targetAngleOffset, setTargetAngleOffset] = useState<number>(0);
  const [lockToTargetAngle, setLockToTargetAngle] = useState<boolean>(false);
  const [hudTopLabel, setHudTopLabel] = useState<string | undefined>(undefined);
  const [hudBottomLabel, setHudBottomLabel] = useState<string | undefined>(undefined);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);
  const [watermarkSuppressed, setWatermarkSuppressed] = useState<boolean>(false);

  // Reset gear angle offset subtly on route transitions so each route feels responsive
  useEffect(() => {
    const routeAngles: Record<ActiveSectionId, number> = {
      hero: 0,
      "quem-somos": 35,
      divisoes: 75,
      especialidades: 120,
      setores: 170,
      obras: 220,
      contato: 280,
      privacidade: 310,
      termos: 335,
    };
    setFocusPart("all");
    setLockToTargetAngle(false);
    setTargetAngleOffset(routeAngles[activeRouteId]);
    setHudTopLabel(undefined);
    setHudBottomLabel(undefined);
    scrollProgressRef.current = 0;
    setScrollPercent(0);
  }, [activeRouteId]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Track scroll progress & velocity across every page
  useEffect(() => {
    let rafId = 0;
    let decayRaf = 0;
    let lastPercent = -1;
    let lastY = window.scrollY;
    let lastTime = performance.now();

    const decayVelocity = () => {
      scrollVelocityRef.current *= 0.88;
      if (Math.abs(scrollVelocityRef.current) > 0.5) {
        decayRaf = requestAnimationFrame(decayVelocity);
      } else {
        scrollVelocityRef.current = 0;
        decayRaf = 0;
      }
    };

    const handleScroll = () => {
      const now = performance.now();
      const dt = Math.max(now - lastTime, 16);
      const currentY = window.scrollY;
      scrollVelocityRef.current = ((currentY - lastY) / dt) * 1000;
      lastY = currentY;
      lastTime = now;

      if (!decayRaf) {
        decayRaf = requestAnimationFrame(decayVelocity);
      }

      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(Math.max(currentY / scrollable, 0), 1) : 0;
      scrollProgressRef.current = progress;

      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          const snapped = Math.round(progress * 200) / 200;
          if (snapped !== lastPercent) {
            lastPercent = snapped;
            setScrollPercent(snapped);
          }
        });
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
      if (decayRaf) cancelAnimationFrame(decayRaf);
    };
  }, [pathname]);

  // Subtle mouse parallax for the persistent 3D watermark
  useEffect(() => {
    if (reducedMotion) return;
    let rafId = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerRef.current = { x: nx, y: ny };

      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          setPointerState({ x: nx, y: ny });
        });
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  const setGearFocus = useCallback(
    (opts: {
      focusPart?: EmblemFocusPart;
      angleOffset?: number;
      lock?: boolean;
      topLabel?: string;
      bottomLabel?: string;
    }) => {
      if (opts.focusPart !== undefined) setFocusPart(opts.focusPart);
      if (opts.angleOffset !== undefined) setTargetAngleOffset(opts.angleOffset);
      if (opts.lock !== undefined) setLockToTargetAngle(opts.lock);
      if (opts.topLabel !== undefined) setHudTopLabel(opts.topLabel);
      if (opts.bottomLabel !== undefined) setHudBottomLabel(opts.bottomLabel);
    },
    []
  );

  const resetGearFocus = useCallback(() => {
    setFocusPart("all");
    setLockToTargetAngle(false);
    setHudTopLabel(undefined);
    setHudBottomLabel(undefined);
  }, []);

  // Ensure watermark resumes automatically when navigating away from Home
  useEffect(() => {
    if (pathname !== "/") {
      setWatermarkSuppressed(false);
    }
  }, [pathname]);

  const togglePause = useCallback(() => {
    setIsPaused((prev) => !prev);
  }, []);

  return (
    <GearContext.Provider
      value={{
        scrollProgressRef,
        scrollVelocityRef,
        pointerRef,
        pointerState,
        scrollPercent,
        activeRouteId,
        darkSurface,
        focusPart,
        targetAngleOffset,
        lockToTargetAngle,
        hudTopLabel,
        hudBottomLabel,
        isPaused,
        reducedMotion,
        watermarkSuppressed,
        setGearFocus,
        resetGearFocus,
        togglePause,
        setWatermarkSuppressed,
      }}
    >
      {children}
    </GearContext.Provider>
  );
}

export function useGear() {
  const ctx = useContext(GearContext);
  if (!ctx) {
    throw new Error("useGear must be used inside GearProvider");
  }
  return ctx;
}
