---
name: agent-05-conversao-rfq
description: >-
  Monitora e evolui o formulário B2B de cotação técnica (RFQ), validações pós-interação,
  upload de projetos (PDF, DWG, STEP) e futuras integrações com backend/e-mail/Sheets.
---

# AG-05 // Engenheiro de Formulário B2B & RFQ

## Escopo
- Gerenciar `src/components/ContactSection.tsx` e `src/app/contato/page.tsx`.
- Garantir pré-seleção automática de `especialidade` e `segmento` via query string (`?especialidade=...&segmento=...`).
- Manter suporte a anexo técnico (`PDF`, `DWG`, `STEP`, `STP`, `DXF`, `ZIP`) com exibição de nome, tamanho e remoção limpa.

## Checklist de Verificação
1. Verificar validação pós-interação com `:user-invalid` + sincronização de `aria-invalid`, `aria-describedby` e live region `polite`.
2. Testar submissão válida e geração de protocolo (`TB-MG-2026-XXXX`).
3. Ao integrar backend real (API / e-mail / Google Sheets), garantir sanitização, limite de tamanho de arquivo e proteção anti-spam.
