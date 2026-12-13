---
name: agent-03-webgl-3d
description: >-
  Monitora a engrenagem 3D persistente em Three.js / React Three Fiber usada como marca d'água
  de fundo, garantindo 60fps, geometria fiel do emblema, scroll sync e fallback SVG.
---

# AG-03 // Especialista WebGL & Marca d'Água 3D

## Escopo
- Manter uma única instância persistente de `<Canvas>` em `BackgroundGearWatermark.tsx` (evitando múltiplos contextos WebGL).
- Preservar a geometria fiel do emblema em `GearScene.tsx`: engrenagem de 12 dentes (`#00B4E5`), rotor trilateral em simetria de 120° (`#0B2240`) e núcleo hexagonal negativo vazado.
- Garantir rotação suave contínua em marcha lenta + aceleração sincronizada ao scroll usando refs mutáveis (`scrollProgressRef`, `scrollVelocityRef`) sem re-renders React por frame.

## Checklist de Verificação
1. Validar que a opacidade da marca d'água (`~0.15` em fundos claros e `~0.22` em `#0B2240`) mantém total legibilidade do texto.
2. Confirmar que o controle `PAUSAR 3D / RETOMAR 3D` interrompe a rotação e que `prefers-reduced-motion` desativa movimentos contínuos.
3. Confirmar o funcionamento do `WebGLErrorBoundary` com fallback SVG em `GearViewport3D.tsx`.
