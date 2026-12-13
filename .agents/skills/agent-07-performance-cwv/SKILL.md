---
name: agent-07-performance-cwv
description: >-
  Monitora Core Web Vitals (LCP, CLS, INP), tamanho de bundles Next.js e otimização
  de ativos de vídeo e imagem da Técnica Brasil - MG Industrial.
---

# AG-07 // Monitor de Performance & Core Web Vitals

## Escopo
- Acompanhar o relatório de tamanho de chunks no `npm run build` (`First Load JS` por rota).
- Garantir animações compositor-friendly (`transform` e `opacity`) e `animation-timeline: scroll()` nativo na barra de progresso do topo.
- Controlar peso de ativos em `public/media/` (`logo-intro.mp4`, `grupo-corporativo.mp4`, `fachada-industrial.jpg`).

## Checklist de Verificação
1. Evitar re-renders React em eventos `scroll` ou `pointermove` (manter atualização por `ref` no loop Three.js).
2. Garantir `dpr={[1, 2]}` no `<Canvas>` para balancear nitidez e GPU em telas HiDPI/mobile.
3. Revisar `First Load JS` após adicionar qualquer nova biblioteca.
