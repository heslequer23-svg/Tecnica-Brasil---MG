---
name: agent-06-qa-visual
description: >-
  Executa inspeção visual e funcional no navegador para todas as 5 rotas do site,
  validando 0 erros de console, carregamento de mídias e responsividade desktop/mobile.
---

# AG-06 // Inspetor de QA Visual & Navegador

## Escopo
- Auditar visualmente `/`, `/quem-somos`, `/especialidades`, `/setores` e `/contato` após qualquer alteração relevante de UI ou roteamento.
- Verificar ausência total de erros de console, requisições 404/500, cortes de layout (`overflow-x`) ou sobreposição de textos sobre a marca d'água 3D.

## Checklist de Verificação
1. Conferir `0` erros no console e `100%` de respostas HTTP 200/206 para imagens e vídeos em `public/media/`.
2. Validar links do `Header` (desktop e drawer mobile) e do `Footer` em todas as rotas.
3. Confirmar que o tema escuro (`#0B2240`) e a marca d'água 3D adaptam-se automaticamente ao entrar e sair de `/setores`.
