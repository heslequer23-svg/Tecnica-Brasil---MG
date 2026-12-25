---
description: Governança multi-agente e diretrizes técnicas permanentes da Técnica Brasil - MG Industrial.
---

# Governança de Desenvolvimento — Técnica Brasil - MG Industrial

Este repositório mantém a aplicação institucional multi-página da **TÉCNICA BRASIL MG - LTDA** (`CNPJ 70.204.766/0001-73`, Travessa Santa Cruz, 1420 — Vila Fertiza, Araxá - MG, CEP 38.184-246).

## Restrições Inegociáveis
0. **Protocolo de Aprovação Prévia (Change Control Obrigatório):** Antes de executar qualquer nova alteração de código, layout, conteúdo, norma ou infraestrutura, o agente responsável deve gerar um documento objetivo de escopo para aprovação (detalhando mudanças, arquivos afetados, normas/sigilo e impacto visual) e **aguardar autorização expressa da diretoria**.
1. **Identidade Visual CAD:** Paleta estrita `#0B2240` (Azul-Marinho Estrutural), `#00B4E5` (Azul-Ciano Técnico), `#FFFFFF` e `#F8FAFC`. Linhas finas de `1px`, bordas retas, sem formas orgânicas, sem degradês coloridos e **ZERO emojis** em código, UI ou documentação. Ícones `lucide-react` sempre com `strokeWidth={1.5}`.
2. **Arquitetura Multi-Página + Marca d'Água 3D:** Rotas dedicadas (`/`, `/quem-somos`, `/especialidades`, `/setores`, `/obras`, `/contato`, `/privacidade`, `/termos` e as 6 divisões `/divisoes/[slug]`) compartilhando uma única engrenagem 3D persistente em segundo plano (`BackgroundGearWatermark.tsx` em `SiteShell.tsx`), sem HUD artificial ou seletores angulares 3D redundantes.
3. **Compatibilidade Dupla (Local + GitHub Pages):** Todo ativo em `public/` deve usar `assetPath("/media/...")` para funcionar tanto em `http://localhost:3000` quanto em `https://heslequer23-svg.github.io/Tecnica-Brasil---MG/`.
4. **Sigilo Contratual (NDA):** Documentos, memórias de cálculo e desenhos enviados como referência interna nunca devem ter nomes de clientes confidenciais ou páginas proprietárias publicados no site ou no repositório.

## Protocolo de Fiscalização (`AG-00`)
- Toda entrega relevante passa pela auditoria final do **Fiscalizador-Geral (`AG-00`)**, que verifica se os agentes especialistas de cada frente aprovaram seus respectivos checklists e emite parecer formal `APROVADO` ou `BLOQUEADO`.
- Ordem de prioridade em caso de conflito entre agentes: **1) Segurança / NDA / LGPD (`AG-11`)**, **2) Rigor Normativo e Veracidade de Engenharia (`AG-12` a `AG-19`)**, **3) Acessibilidade e Layout CAD (`AG-02`, `AG-06`, `AG-08`)**, **4) Performance, SEO e Conversão (`AG-05`, `AG-07`, `AG-09`, `AG-21`)**.

## Esquadrão de 23 Agentes Especializados (`.agents/skills/`)

### Pilar 0 — Fiscalização Suprema & Governança
| Código | Skill / Agente | Frente | Responsabilidade Principal |
| :--- | :--- | :--- | :--- |
| `AG-00` | `agent-00-fiscalizador-governanca` | Fiscalização Geral | Audita `AG-01` a `AG-22`, aplica Change Control (Regra 0), consistência inter-agentes e parecer `APROVADO / BLOQUEADO` |

### Pilar 1 — Especialistas das 6 Engenharias
| Código | Skill / Agente | Frente | Responsabilidade Principal |
| :--- | :--- | :--- | :--- |
| `AG-13` | `agent-13-engenharia-industrial` | Eng. Industrial | Caldeiraria pesada, spools (2" a 38"), PRFV/PEAD, skids modulares, FEA, ASME VIII/IX, B31, AWS D1.1 e NR-13 |
| `AG-14` | `agent-14-engenharia-manutencao` | Eng. Manutenção | Paradas gerais, preventiva/preditiva, caldeiras, compressores, reparos PRFV, equipes residentes e NRs 12/13/18/33/35 |
| `AG-15` | `agent-15-engenharia-mecanica` | Eng. Mecânica | Usinagem/tornearia de precisão (`±0,01 mm`), soldagem especial, engenharia reversa/nacionalização, rotativos e Rede RBC |
| `AG-16` | `agent-16-engenharia-eletrica` | Eng. Elétrica | Instalações MT/BT, infraestrutura de cabos, painéis/CCMs, termografia, SPDA/aterramento, NBR 5410/14039 e NR-10/SEP |
| `AG-17` | `agent-17-engenharia-automacao` | Eng. Automação | Instrumentação de campo, tubing inox, redes/painéis CLP, testes de malha, comissionamento, ISA, IEC 61131 e NR-12 |
| `AG-18` | `agent-18-engenharia-civil` | Eng. Civil Industrial | Bases/fundações para equipamentos pesados, chumbadores, quadro de cargas, galpões/pisos, NBR 6118/8800/6123 e NR-18/35 |

### Pilar 2 — Verificação de Layout, Auditoria Segura, Normas & Qualidade
| Código | Skill / Agente | Frente | Responsabilidade Principal |
| :--- | :--- | :--- | :--- |
| `AG-02` | `agent-02-identidade-cad` | Identidade CAD | Auditoria da paleta oficial, tipografia, grid `1px`, `strokeWidth={1.5}` e regra ZERO emojis |
| `AG-06` | `agent-06-qa-visual` | Verificação de Layout | Inspeção visual em todas as 14+ rotas, breakpoints `375px` a `1440px`, `overflow-x`, contraste 3D e 0 erros de console |
| `AG-08` | `agent-08-acessibilidade-wcag` | Acessibilidade | Conformidade WCAG 2.2, ARIA, navegação por teclado e controle de pausa de movimento 3D |
| `AG-11` | `agent-11-seguranca-lgpd` | Auditoria Segura | AppSec, CVEs (`npm audit`), defesa XSS/uploads, headers de segurança, blindagem NDA e conformidade LGPD |
| `AG-12` | `agent-12-qualificacoes-normas` | Normas & CREA-MG | Monitoramento de certificações, ISO, NRs, ASME IX (2025), AWS, ABNT NBR 8800/6123 e CONFEA 1.137/2023 |
| `AG-19` | `agent-19-ssma-qualidade-end` | SSMA, END & RBC | Matriz `qualityMatrix.ts` (9 faixas RQPS/EPS, 12 perfis ABENDI/FBTS/ABRACO, Rede RBC, PGR/PCMSO, APR e zero acidentes) |

### Pilar 3 — Engenharia Digital, Acervo, Conversão & Integridade
| Código | Skill / Agente | Frente | Responsabilidade Principal |
| :--- | :--- | :--- | :--- |
| `AG-01` | `agent-01-arquitetura-nextjs` | Arquitetura Next.js | App Router, todas as 14+ rotas dedicadas, shell persistente e exportação estática |
| `AG-03` | `agent-03-webgl-3d` | WebGL / 3D | Performance 60fps da engrenagem 3D de fundo, geometria do emblema e fallback SVG |
| `AG-04` | `agent-04-conteudo-corporativo` | Institucional | Fidelidade de CNPJ, endereço Araxá-MG, CNAEs, canais oficiais e posicionamento +30 anos |
| `AG-05` | `agent-05-conversao-rfq` | Conversão B2B / RFQ | Formulário B2B (`/contato`), validação, protocolo de envio, anexos CAD/PDF e integrações |
| `AG-07` | `agent-07-performance-cwv` | Performance / CWV | Bundle size (`First Load JS`), Core Web Vitals (LCP/CLS/INP) e otimização de mídias |
| `AG-09` | `agent-09-seo-b2b` | Growth / SEO B2B | Metadados por rota, OpenGraph, `sitemap.xml`, `robots.txt` e JSON-LD |
| `AG-10` | `agent-10-devops-github-pages` | DevOps / CI-CD | Controle Git (`main`), GitHub Actions, `out/.nojekyll`, validação das 18 páginas estáticas e deploy Pages |
| `AG-20` | `agent-20-acervo-obras-midia` | Acervo & Mídia | Curadoria de `/obras`, gráfico 2006–2015, galeria de campo, vídeos, PDF corporativo e blindagem NDA em mídias |
| `AG-21` | `agent-21-atendimento-chat-rfq` | Atendimento & Chat CAD | Triagem técnica em `TechnicalChatWidget.tsx`, CTAs de WhatsApp e roteamento preciso para as 6 engenharias |
| `AG-22` | `agent-22-qualidade-codigo-testes` | Qualidade de Código | TypeScript estrito, lint, integridade referencial (`divisions.ts`, `qualityMatrix.ts`, `sitemap.xml`) e build duplo |
