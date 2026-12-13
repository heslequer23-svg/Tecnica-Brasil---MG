import React from "react";

interface EmblemSvgProps {
  className?: string;
  variant?: "light" | "dark";
}

/**
 * Geometric vector emblem faithful to the official Técnica Brasil - MG Industrial brand manual:
 * - 12-tooth industrial gear in Technical Cyan (#00B4E5)
 * - 3-beam interlocking trilateral rotor in Structural Navy (#0B2240) or White on dark surfaces
 * - Negative central precision hexagon
 */
export function BrandEmblemSvg({ className = "h-10 w-10", variant = "light" }: EmblemSvgProps) {
  const rotorFill = variant === "dark" ? "#FFFFFF" : "#0B2240";
  const cutFill = variant === "dark" ? "#0B2240" : "#FFFFFF";

  // Generate 12-tooth industrial gear path mathematically (teeth at every 30 degrees)
  const teeth = 12;
  const rOuter = 44;
  const rRoot = 36.5;
  const cx = 50;
  const cy = 50;

  const gearPoints: string[] = [];
  for (let i = 0; i < teeth; i++) {
    const baseAngle = (i * 360) / teeth;
    const angles = [
      { deg: baseAngle - 11.5, r: rRoot },
      { deg: baseAngle - 7.5, r: rOuter },
      { deg: baseAngle + 7.5, r: rOuter },
      { deg: baseAngle + 11.5, r: rRoot },
    ];
    for (const pt of angles) {
      const rad = ((pt.deg - 90) * Math.PI) / 180;
      const x = cx + pt.r * Math.cos(rad);
      const y = cy + pt.r * Math.sin(rad);
      gearPoints.push(`${x.toFixed(2)},${y.toFixed(2)}`);
    }
  }
  const gearPath = `M ${gearPoints[0]} L ${gearPoints.slice(1).join(" L ")} Z`;

  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Cyan 12-tooth industrial gear ring */}
      <path d={gearPath} fill="#00B4E5" />
      <circle cx="50" cy="50" r="28" fill={cutFill} />

      {/* Three interlocking structural rotor beams (120-degree symmetry) */}
      {[0, 120, 240].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 50 50)`}>
          {/* Clearance knockout behind beam for sharp technical separation */}
          <path
            d="M 42.5 52 L 49.5 4.5 L 57.5 4.5 L 65.5 47 L 57.5 52 L 52.2 21.5 L 47.5 49 Z"
            fill={cutFill}
            stroke={cutFill}
            strokeWidth="2.8"
            strokeLinejoin="miter"
          />
          {/* Primary structural rotor beam */}
          <path
            d="M 44 49 L 50.2 6.5 L 56.2 6.5 L 63.8 46.5 L 57.2 50.2 L 52.3 21.5 L 48.2 46.5 Z"
            fill={rotorFill}
          />
        </g>
      ))}

      {/* Central structural truss ring + negative precision hexagon */}
      <polygon
        points="50,33.5 64.3,41.75 64.3,58.25 50,66.5 35.7,58.25 35.7,41.75"
        fill={rotorFill}
      />
      <polygon
        points="50,40.5 58.2,45.25 58.2,54.75 50,59.5 41.8,54.75 41.8,45.25"
        fill={cutFill}
      />
    </svg>
  );
}

interface BrandMarkProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  className?: string;
}

/**
 * Official typographic lockup:
 * TÉCNICA BRASIL - MG above INDUSTRIAL (higher weight), separated by a #00B4E5 hairline rule.
 */
export function BrandMark({ variant = "light", size = "md", className = "" }: BrandMarkProps) {
  const textColor = variant === "dark" ? "text-white" : "text-navy";

  const dims = {
    sm: {
      emblem: "h-9 w-9",
      top: "text-[10px] tracking-[0.14em]",
      bottom: "text-[17px] tracking-[0.04em]",
      gap: "gap-2.5",
      rule: "my-[2px] h-[1.5px]",
    },
    md: {
      emblem: "h-11 w-11",
      top: "text-[11px] tracking-[0.14em]",
      bottom: "text-[20px] tracking-[0.04em]",
      gap: "gap-3",
      rule: "my-[3px] h-[2px]",
    },
    lg: {
      emblem: "h-14 w-14",
      top: "text-[13px] tracking-[0.15em]",
      bottom: "text-[26px] tracking-[0.04em]",
      gap: "gap-4",
      rule: "my-[4px] h-[2px]",
    },
  }[size];

  return (
    <div className={`inline-flex items-center select-none ${dims.gap} ${className}`}>
      <BrandEmblemSvg className={`${dims.emblem} shrink-0`} variant={variant} />
      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-bold uppercase ${textColor} ${dims.top}`}
        >
          TÉCNICA BRASIL - MG
        </span>
        <span className={`w-full bg-cyan-tech ${dims.rule}`} aria-hidden="true" />
        <span
          className={`font-display font-extrabold uppercase ${textColor} ${dims.bottom}`}
        >
          INDUSTRIAL
        </span>
      </div>
    </div>
  );
}
