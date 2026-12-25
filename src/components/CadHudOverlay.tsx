"use client";

import React from "react";
import type { ActiveSectionId, EmblemFocusPart } from "@/lib/motion";

interface CadHudOverlayProps {
  angleDeg: number;
  pointer: { x: number; y: number };
  activeSection: ActiveSectionId;
  focusPart: EmblemFocusPart;
  topLeftLabel?: string;
  bottomLeftLabel?: string;
  darkSurface?: boolean;
}

const MAJOR_DEGREES = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

const FOCUS_LABELS: Record<EmblemFocusPart, string> = {
  all: "CONJUNTO INTEGRADO",
  core: "EL-01 // NÚCLEO HEXAGONAL",
  rotor: "EL-02 // ROTOR TRILATERAL",
  gear: "EL-03 // ENGRENAGEM INDUSTRIAL",
};

const SECTION_CODES: Record<ActiveSectionId, string> = {
  hero: "SEC-00 // ABERTURA",
  "quem-somos": "SEC-01 // QUEM SOMOS",
  divisoes: "SEC-01 // DIVISÕES",
  especialidades: "SEC-02 // ESPECIALIDADES",
  setores: "SEC-03 // SETORES",
  obras: "SEC-04 // OBRAS",
  contato: "SEC-05 // CONTATO",
  privacidade: "SEC-06 // PRIVACIDADE",
  termos: "SEC-07 // TERMOS",
};

export function CadHudOverlay({
  angleDeg,
  pointer,
  activeSection,
  focusPart,
  topLeftLabel,
  bottomLeftLabel,
  darkSurface = false,
}: CadHudOverlayProps) {
  const strokePrimary = darkSurface ? "rgba(255,255,255,0.28)" : "rgba(11,34,64,0.28)";
  const strokeAccent = darkSurface ? "#00B4E5" : "#007094";
  const textFill = darkSurface ? "rgba(255,255,255,0.75)" : "rgba(11,34,64,0.74)";

  const shiftX = (pointer.x * 5).toFixed(1);
  const shiftY = (pointer.y * 5).toFixed(1);
  const formattedAngle = angleDeg.toFixed(1).padStart(5, "0");

  return (
    <div className="pointer-events-none absolute inset-0 select-none" aria-hidden="true">
      <svg
        viewBox="0 0 500 500"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g transform={`translate(${shiftX}, ${shiftY})`}>
          <line x1="18" y1="250" x2="482" y2="250" stroke={strokePrimary} strokeWidth="0.75" strokeDasharray="4 4" />
          <line x1="250" y1="18" x2="250" y2="482" stroke={strokePrimary} strokeWidth="0.75" strokeDasharray="4 4" />

          <text x="468" y="242" fill={strokeAccent} fontSize="8.5" fontFamily="var(--font-space-grotesk)" fontWeight="600">
            +X
          </text>
          <text x="20" y="242" fill={textFill} fontSize="8.5" fontFamily="var(--font-space-grotesk)" fontWeight="600">
            -X
          </text>
          <text x="256" y="28" fill={strokeAccent} fontSize="8.5" fontFamily="var(--font-space-grotesk)" fontWeight="600">
            +Y
          </text>
          <text x="256" y="478" fill={textFill} fontSize="8.5" fontFamily="var(--font-space-grotesk)" fontWeight="600">
            -Y
          </text>

          <circle cx="250" cy="250" r="222" stroke={strokePrimary} strokeWidth="0.75" />
          <circle cx="250" cy="250" r="196" stroke={strokeAccent} strokeWidth="0.75" strokeOpacity="0.45" />

          <path d="M 250 38 L 246 47 L 254 47 Z" fill={strokeAccent} />
          <line x1="250" y1="47" x2="250" y2="58" stroke={strokeAccent} strokeWidth="1" />

          <path d="M 22 42 L 22 22 L 42 22" stroke={strokeAccent} strokeWidth="1" />
          <path d="M 458 22 L 478 22 L 478 42" stroke={strokeAccent} strokeWidth="1" />
          <path d="M 22 458 L 22 478 L 42 478" stroke={strokeAccent} strokeWidth="1" />
          <path d="M 458 478 L 478 478 L 478 458" stroke={strokeAccent} strokeWidth="1" />
        </g>

        <g transform={`rotate(${angleDeg.toFixed(2)} 250 250)`}>
          {Array.from({ length: 72 }).map((_, i) => {
            const deg = i * 5;
            const isMajor = deg % 30 === 0;
            const isMid = deg % 15 === 0 && !isMajor;
            const r1 = 196;
            const r2 = isMajor ? 210 : isMid ? 205 : 201;
            const rad = ((deg - 90) * Math.PI) / 180;
            const x1 = 250 + r1 * Math.cos(rad);
            const y1 = 250 + r1 * Math.sin(rad);
            const x2 = 250 + r2 * Math.cos(rad);
            const y2 = 250 + r2 * Math.sin(rad);
            return (
              <line
                key={deg}
                x1={x1.toFixed(1)}
                y1={y1.toFixed(1)}
                x2={x2.toFixed(1)}
                y2={y2.toFixed(1)}
                stroke={isMajor ? strokeAccent : strokePrimary}
                strokeWidth={isMajor ? "1.1" : "0.65"}
              />
            );
          })}

          {MAJOR_DEGREES.map((deg) => {
            const rad = ((deg - 90) * Math.PI) / 180;
            const r = 217;
            const x = 250 + r * Math.cos(rad);
            const y = 250 + r * Math.sin(rad);
            const highlight = deg % 90 === 0;
            return (
              <text
                key={deg}
                x={x.toFixed(1)}
                y={y.toFixed(1)}
                fill={highlight ? strokeAccent : textFill}
                fontSize={highlight ? "9" : "7.5"}
                fontFamily="var(--font-space-grotesk)"
                fontWeight="600"
                textAnchor="middle"
                dominantBaseline="central"
                transform={`rotate(${-angleDeg.toFixed(2)} ${x.toFixed(1)} ${y.toFixed(1)})`}
              >
                {deg}°
              </text>
            );
          })}

          <circle
            cx="250"
            cy="250"
            r="156"
            stroke={strokeAccent}
            strokeWidth="0.7"
            strokeOpacity="0.4"
            strokeDasharray="2 6"
          />
        </g>

        <text
          x="32"
          y="37"
          fill={textFill}
          fontSize="8.5"
          fontFamily="var(--font-space-grotesk)"
          fontWeight="600"
          letterSpacing="0.08em"
        >
          {topLeftLabel ?? SECTION_CODES[activeSection]}
        </text>
        <text
          x="32"
          y="471"
          fill={strokeAccent}
          fontSize="8.5"
          fontFamily="var(--font-space-grotesk)"
          fontWeight="600"
          letterSpacing="0.08em"
        >
          {bottomLeftLabel ?? FOCUS_LABELS[focusPart]}
        </text>
        <text
          x="468"
          y="37"
          fill={strokeAccent}
          fontSize="9"
          fontFamily="var(--font-space-grotesk)"
          fontWeight="600"
          textAnchor="end"
          letterSpacing="0.06em"
        >
          ROT {formattedAngle}°
        </text>
        <text
          x="468"
          y="471"
          fill={textFill}
          fontSize="8.5"
          fontFamily="var(--font-space-grotesk)"
          fontWeight="600"
          textAnchor="end"
          letterSpacing="0.06em"
        >
          TOL ±0,01 MM
        </text>
      </svg>
    </div>
  );
}
