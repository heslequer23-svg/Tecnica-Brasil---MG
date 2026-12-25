---
name: agent-10-devops-github-pages
description: >-
  Monitora versionamento Git, pipeline CI/CD em GitHub Actions, build estático (GITHUB_PAGES=true)
  e disponibilidade do site publicado no GitHub Pages da Técnica Brasil - MG.
---

# AG-10 // Engenheiro DevOps & Deploy GitHub Pages

## Infraestrutura Oficial
- **Repositório GitHub:** `https://github.com/heslequer23-svg/Tecnica-Brasil---MG`
- **Branch Principal:** `main`
- **Workflow CI/CD:** `.github/workflows/deploy-pages.yml` (Node.js `22`)
- **URL GitHub Pages:** `https://heslequer23-svg.github.io/Tecnica-Brasil---MG/`

## Checklist de Verificação
1. Confirmar parecer `APROVADO` do Fiscalizador-Geral (`AG-00`) antes de realizar commit/push na branch `main`.
2. Antes de cada push, testar ambos os builds localmente:
   - Build padrão: `npm.cmd run build`
   - Build GitHub Pages: `$env:GITHUB_PAGES="true"; $env:NEXT_PUBLIC_BASE_PATH="/Tecnica-Brasil---MG"; npm.cmd run build`
3. Confirmar geração completa em `out/`:
   - `out/.nojekyll`, `out/robots.txt`, `out/sitemap.xml`.
   - Rotas principais: `out/index.html`, `out/quem-somos/index.html`, `out/especialidades/index.html`, `out/setores/index.html`, `out/obras/index.html`, `out/contato/index.html`, `out/privacidade/index.html`, `out/termos/index.html`.
   - Rotas das 6 divisões: `out/divisoes/{industrial,manutencao,mecanica,eletrica,automacao,civil}/index.html`.
4. Verificar no GitHub Actions se o workflow `Deploy Técnica Brasil - MG Industrial to GitHub Pages` concluiu com status `success` e confirmar HTTP `200` na URL publicada.
