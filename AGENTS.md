---
description: Governança multi-agente e diretrizes técnicas permanentes da Técnica Brasil - MG Industrial.
---

# Governança de Desenvolvimento — Técnica Brasil - MG Industrial

Este repositório mantém a aplicação institucional multi-página da **TÉCNICA BRASIL MG - LTDA** (`CNPJ 70.204.766/0001-73`, Travessa Santa Cruz, 1420 — Vila Fertiza, Araxá - MG, CEP 38.184-246).

## Restrições Inegociáveis
0. **Protocolo de Aprovação Prévia (Change Control Obrigatório):** Antes de executar qualquer nova alteração de código, layout, conteúdo, norma ou infraestrutura, o agente responsável deve gerar um documento objetivo de escopo para aprovação (detalhando mudanças, arquivos afetados, normas/sigilo e impacto visual) e **aguardar autorização expressa da diretoria**.
1. **Identidade Visual CAD:** Paleta estrita `#0B2240` (Azul-Marinho Estrutural), `#00B4E5` (Azul-Ciano Técnico), `#FFFFFF` e `#F8FAFC`. Linhas finas de `1px`, bordas retas, sem formas orgânicas, sem degradês coloridos e **ZERO emojis** em código, UI ou documentação. Ícones `lucide-react` sempre com `strokeWidth={1.5}`.
2. **Arquitetura Multi-Página + Marca d'Água 3D:** Rotas dedicadas (`/`, `/quem-somos`, `/especialidades`, `/setores`, `/obras`, `/contato` e as 6 divisões `/divisoes/[slug]`) compartilhando uma única engrenagem 3D persistente em segundo plano (`BackgroundGearWatermark.tsx` em `SiteShell.tsx`), sem HUD artificial ou seletores angulares 3D redundantes.
3. **Compatibilidade Dupla (Local + GitHub Pages):** Todo ativo em `public/` deve usar `assetPath("/media/...")` para funcionar tanto em `http://localhost:3000` quanto em `https://heslequer23-svg.github.io/Tecnica-Brasil---MG/`.
4. **Sigilo Contratual (NDA):** Documentos, memórias de cálculo e desenhos enviados como referência interna nunca devem ter nomes de clientes confidenciais ou páginas proprietárias publicados no site ou no repositório.

## Esquadrão de 12 Agentes Especializados (`.agents/skills/`)

| Código | Skill / Agente | Frente | Responsabilidade Principal |
| :--- | :--- | :--- | :--- |
| `AG-01` | `agent-01-arquitetura-nextjs` | Front-End | Arquitetura App Router, rotas dedicadas e exportação estática |
| `AG-02` | `agent-02-identidade-cad` | Front-End / UI | Auditoria da paleta oficial, tipografia, grid `1px` e regra ZERO emojis |
| `AG-03` | `agent-03-webgl-3d` | Front-End / 3D | Performance 60fps da engrenagem 3D de fundo, geometria e fallback SVG |
| `AG-04` | `agent-04-conteudo-corporativo` | Institucional | Fidelidade de CNPJ, endereço Araxá-MG, CNAEs e posicionamento +30 anos |
| `AG-05` | `agent-05-conversao-rfq` | Back-End / RFQ | Formulário B2B, APIs de envio, upload CAD/PDF e integrações (E-mail/Sheets) |
| `AG-06` | `agent-06-qa-visual` | QA / Testes | Verificação visual no navegador, 0 erros de console e responsividade |
| `AG-07` | `agent-07-performance-cwv` | Performance | Bundle size, Core Web Vitals (LCP/CLS/INP) e otimização de mídias |
| `AG-08` | `agent-08-acessibilidade-wcag` | Acessibilidade | Conformidade WCAG 2.2, ARIA, teclado e controle de pausa de movimento |
| `AG-09` | `agent-09-seo-b2b` | Growth / SEO | Metadados por rota, OpenGraph, `sitemap.xml`, `robots.txt` e JSON-LD |
| `AG-10` | `agent-10-devops-github-pages` | DevOps / CI-CD | Controle Git (`main`), GitHub Actions, `out/.nojekyll` e deploy Pages |
| `AG-11` | `agent-11-seguranca-lgpd` | Segurança | AppSec, proteção de uploads/formulários, headers, dependências e LGPD |
| `AG-12` | `agent-12-qualificacoes-normas` | Qualificações | Monitoramento de certificações, ISO, NRs, ASME, AWS, NBR 8800 e CREA-MG |
