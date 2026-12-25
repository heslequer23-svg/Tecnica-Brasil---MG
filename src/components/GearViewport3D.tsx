"use client";

import React, { Component, Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { GearScene } from "@/components/GearScene";
import { CadHudOverlay } from "@/components/CadHudOverlay";
import { BrandEmblemSvg } from "@/components/BrandMark";
import type { ActiveSectionId, EmblemFocusPart } from "@/lib/motion";

interface WebGLErrorBoundaryProps {
  children: React.ReactNode;
  fallback: React.ReactNode;
}

interface WebGLErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<WebGLErrorBoundaryProps, WebGLErrorBoundaryState> {
  constructor(props: WebGLErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): WebGLErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export interface GearViewport3DProps {
  scrollProgressRef: React.MutableRefObject<number>;
  scrollVelocityRef?: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  pointerState: { x: number; y: number };
  activeSection: ActiveSectionId;
  focusPart: EmblemFocusPart;
  targetAngleOffset: number;
  lockToTargetAngle?: boolean;
  topLeftLabel?: string;
  bottomLeftLabel?: string;
  showHud?: boolean;
  isPaused: boolean;
  reducedMotion: boolean;
  darkSurface?: boolean;
  suspended?: boolean;
  className?: string;
}

export function GearViewport3D({
  scrollProgressRef,
  scrollVelocityRef,
  pointerRef,
  pointerState,
  activeSection,
  focusPart,
  targetAngleOffset,
  lockToTargetAngle = false,
  topLeftLabel,
  bottomLeftLabel,
  showHud = true,
  isPaused,
  reducedMotion,
  darkSurface = false,
  suspended = false,
  className = "",
}: GearViewport3DProps) {
  const [angleDeg, setAngleDeg] = useState(targetAngleOffset);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    try {
      const testCanvas = document.createElement("canvas");
      const gl =
        testCanvas.getContext("webgl2") ||
        testCanvas.getContext("webgl") ||
        testCanvas.getContext("experimental-webgl");
      if (!gl) {
        setWebglReady(false);
      }
    } catch {
      setWebglReady(false);
    }
  }, []);

  useEffect(() => {
    if (webglReady) return;
    let raf = 0;
    const tick = () => {
      const deg = lockToTargetAngle
        ? targetAngleOffset
        : (scrollProgressRef.current * 360 + targetAngleOffset) % 360;
      setAngleDeg(Math.round(deg * 2) / 2);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [webglReady, scrollProgressRef, targetAngleOffset, lockToTargetAngle]);

  const svgFallback = (
    <div className="flex h-full w-full items-center justify-center">
      <div
        className="w-[54%] transition-transform duration-300"
        style={{
          transform: `perspective(900px) rotateX(${(-pointerState.y * 12).toFixed(1)}deg) rotateY(${(
            pointerState.x * 14
          ).toFixed(1)}deg) rotateZ(${angleDeg.toFixed(1)}deg)`,
        }}
      >
        <BrandEmblemSvg className="h-full w-full" variant={darkSurface ? "dark" : "light"} />
      </div>
    </div>
  );

  return (
    <div
      className={`relative aspect-square w-full ${className}`}
      role="img"
      aria-label="Modelo 3D interativo da engrenagem industrial Técnica Brasil - MG com transferidor técnico CAD"
    >
      <div className="absolute inset-0">
        {webglReady ? (
          <WebGLErrorBoundary fallback={svgFallback}>
            <Canvas
              dpr={[1, 2]}
              frameloop={suspended ? "never" : "always"}
              camera={{ position: [0, 0, 6.2], fov: 38 }}
              gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
              onCreated={({ gl }) => {
                gl.domElement.addEventListener("webglcontextlost", () => setWebglReady(false));
              }}
            >
              <Suspense fallback={null}>
                <GearScene
                  scrollProgressRef={scrollProgressRef}
                  scrollVelocityRef={scrollVelocityRef}
                  pointerRef={pointerRef}
                  focusPart={focusPart}
                  targetAngleOffset={targetAngleOffset}
                  lockToTargetAngle={lockToTargetAngle}
                  isPaused={isPaused}
                  reducedMotion={reducedMotion}
                  darkSurface={darkSurface}
                  onAngleChange={setAngleDeg}
                />
              </Suspense>
            </Canvas>
          </WebGLErrorBoundary>
        ) : (
          svgFallback
        )}
      </div>

      {showHud && (
        <CadHudOverlay
          angleDeg={angleDeg}
          pointer={pointerState}
          activeSection={activeSection}
          focusPart={focusPart}
          topLeftLabel={topLeftLabel}
          bottomLeftLabel={bottomLeftLabel}
          darkSurface={darkSurface}
        />
      )}
    </div>
  );
}
