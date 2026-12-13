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
- **Workflow CI/CD:** `.github/workflows/deploy-pages.yml`
- **URL GitHub Pages:** `https://heslequer23-svg.github.io/Tecnica-Brasil---MG/`

## Checklist de Verificação
1. Antes de cada push, testar ambos os builds localmente:
   - Build padrão: `npm run build`
   - Build GitHub Pages: `$env:GITHUB_PAGES="true"; $env:NEXT_PUBLIC_BASE_PATH="/Tecnica-Brasil---MG"; npm run build`
2. Confirmar que `out/.nojekyll` e todas as rotas (`out/index.html`, `out/quem-somos/index.html`, `out/especialidades/index.html`, `out/setores/index.html`, `out/contato/index.html`) foram geradas.
3. Verificar no GitHub em **Settings -> Pages -> Source** se está selecionado **GitHub Actions** e confirmar status HTTP `200` na URL publicada.
