"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  MessageSquare,
  X,
  Send,
  RotateCcw,
  ArrowUpRight,
  Mail,
  FileText,
} from "lucide-react";

interface ChatMessage {
  id: string;
  sender: "assistant" | "user";
  text: string;
  specialty?: string;
}

interface QuickTopic {
  id: string;
  label: string;
  specialty: string;
  reply: string;
}

const DEFAULT_SPECIALTY = "MOD-02 // CALDEIRARIA & INDUSTRIAL";

const QUICK_TOPICS: QuickTopic[] = [
  {
    id: "industrial",
    label: "Industrial, Spools, PRFV e Skids",
    specialty: "MOD-02 // CALDEIRARIA & INDUSTRIAL",
    reply:
      "Atuamos em pipe shop e caldeiraria pesada (spools 2\" a 38\" em aço carbono, liga, inox e PEAD), equipamentos e estruturas em PRFV (ASME RTP-1 / NBR 15708), tanques, vasos, lavadores, trocadores e integração de skids modulares. Acervo com 9 faixas RQPS/EPS sob ASME Seção IX (ed. 2025) e ASME Seção VIII/B31.",
  },
  {
    id: "mecanica",
    label: "Mecânica e Usinagem",
    specialty: "MOD-01 // USINAGEM & MECÂNICA",
    reply:
      "Executamos tornearia pesada, fresamento, mandrilhamento, recuperação dimensional, revestimentos e engenharia reversa (nacionalização de equipamentos) com tolerância de ±0,01 mm e instrumentos calibrados na Rede RBC.",
  },
  {
    id: "manutencao",
    label: "Manutenção e Parada Geral",
    specialty: "MOD-03 // MANUTENÇÃO INDUSTRIAL",
    reply:
      "Mobilizamos equipes multidisciplinares para paradas gerais programadas (caldeiraria, mecânica, compressores, caldeiras e reparos em PRFV in loco), sob PGR/PCMSO rigorosos, APR e cultura de zero acidentes.",
  },
  {
    id: "eletrica",
    label: "Elétrica Industrial (NR-10)",
    specialty: "MOD-04 // ELÉTRICA INDUSTRIAL",
    reply:
      "Executamos instalações elétricas industriais de média e baixa tensão, eletrocalhas, painéis e CCMs, termografia, SPDA/aterramento (ABNT NBR 5410, NBR 14039 e NBR 5419) com equipes habilitadas em NR-10 Básico/SEP.",
  },
  {
    id: "automacao",
    label: "Automação e Instrumentação",
    specialty: "MOD-05 // AUTOMAÇÃO & INSTRUMENTAÇÃO",
    reply:
      "Realizamos montagem de instrumentação de campo, tubing em aço inox, interligação de redes e painéis CLP, testes de malha, comissionamento e retrofitting de segurança funcional (ISA, IEC 61131, NBR ISO 13849 e NR-12).",
  },
  {
    id: "civil",
    label: "Civil Industrial e Bases",
    specialty: "MOD-06 // CIVIL INDUSTRIAL",
    reply:
      "Executamos bases e fundações para equipamentos pesados, chumbadores de precisão, pisos fabris e compatibilização direta com quadros de cargas e reações nas bases (ABNT NBR 6118, NBR 6122 e NBR 8800).",
  },
  {
    id: "normas",
    label: "Normas ASME IX, RQPS e RBC",
    specialty: "ESCOPO INTEGRADO — MÚLTIPLAS ESPECIALIDADES",
    reply:
      "Seguimos ASME Seção IX (BPVC ed. 2025 — obrigatória desde jan/2026), ASME Sec. VIII, ASME B31, ASME RTP-1, AWS D1.1, ABNT NBR 8800 e NBR 6123:2023 (vento/FEA), emissão de ART (CONFEA 1.137/2023), 12 perfis de inspetores ABENDI/FBTS/ABRACO e metrologia Rede RBC.",
  },
  {
    id: "contato",
    label: "CNPJ, Araxá - MG e Contato",
    specialty: "ESCOPO INTEGRADO — MÚLTIPLAS ESPECIALIDADES",
    reply:
      "TECNICA BRASIL MG - LTDA · CNPJ 70.204.766/0001-73 · Travessa Santa Cruz, 1420 — Vila Fertiza, Araxá - MG (CEP 38.184-246). E-mail: comercial@tecnicabrasilmg.com.br · WhatsApp: +55 (12) 98206-3230. Atuação nacional.",
  },
];

const INITIAL_MESSAGE: ChatMessage = {
  id: "welcome",
  sender: "assistant",
  text: "Canal de Triagem Técnica da Técnica Brasil - MG Industrial. Selecione uma das 6 engenharias abaixo ou descreva seu escopo para encaminhamento direto à nossa equipe.",
};

function resolveTechnicalReply(input: string): { text: string; specialty: string } {
  const q = input.toLowerCase();

  // Specific engineering disciplines are evaluated BEFORE generic norms/standards
  if (/(usinagem|torno|eixo|reversa|nacionaliza|peca|peça|fresa|flange|bucha|mancal|redutor|rotativo|alinhamento)/.test(q)) {
    return {
      specialty: "MOD-01 // USINAGEM & MECÂNICA",
      text: "A unidade Mecânica atende usinagem de precisão (±0,01 mm), recuperação dimensional, revestimentos anti-desgaste, alinhamento de rotativos e engenharia reversa para nacionalização de equipamentos com relatório dimensional rastreado na Rede RBC.",
    };
  }
  if (/(eletric|elétric|subestac|subestaç|painel|paineis|painéis|ccm|spda|aterramento|termograf|nr-?10|5410|14039|5419|cabo|media tensao|média tensão)/.test(q)) {
    return {
      specialty: "MOD-04 // ELÉTRICA INDUSTRIAL",
      text: "A unidade Elétrica executa infraestrutura de cabos MT/BT, montagem e comissionamento de painéis e CCMs, termografia, aterramento e SPDA sob ABNT NBR 5410, NBR 14039, NBR 5419 e NR-10 (Básico e SEP).",
    };
  }
  if (/(automac|automaç|clp|plc|instrument|malha|valvula|válvula|transmissor|tubing|sensor|supervis|iec 61131|13849|nr-?12)/.test(q)) {
    return {
      specialty: "MOD-05 // AUTOMAÇÃO & INSTRUMENTAÇÃO",
      text: "A unidade de Automação executa montagem de instrumentação de campo, tubing em aço inox, interligação de redes e painéis CLP, testes de malha, comissionamento e retrofitting de segurança conforme ISA, IEC 61131 e NR-12.",
    };
  }
  if (/(civil|base|fundac|fundaç|chumbador|concreto|piso industrial|galpao|galpão|bacia de contenc|6118|6122)/.test(q)) {
    return {
      specialty: "MOD-06 // CIVIL INDUSTRIAL",
      text: "A unidade Civil executa bases e fundações em concreto armado, chumbadores de precisão, pisos industriais e compatibilização de quadros de cargas e reações nas bases conforme ABNT NBR 6118, NBR 6122 e NR-18/35.",
    };
  }
  if (/(parada|manuten|compressor|caldeira|preventiva|preditiva|corretiva|residente|pgr|pcmso|seguranca|segurança|nr-?33|nr-?35)/.test(q)) {
    return {
      specialty: "MOD-03 // MANUTENÇÃO INDUSTRIAL",
      text: "A unidade de Manutenção atua em paradas gerais industriais e contratos contínuos (mecânica, caldeiraria, caldeiras, compressores e reparos em PRFV), com equipes habilitadas em todas as NRs, PGR/PCMSO rigorosos e meta de zero acidentes.",
    };
  }
  if (/(prfv|fibra|gradil|degrau|gi-?38|pead|caldeiraria|spool|vaso|tanque|skid|lavador|trocador|retrofit|fea|calculo|cálculo|nr-?13|rtp-1|15708|bunker|gamagrafia|radiografia)/.test(q)) {
    return {
      specialty: "MOD-02 // CALDEIRARIA & INDUSTRIAL",
      text: "Nossa unidade Industrial executa caldeiraria pesada, spools (aço carbono, liga, inox e PEAD), produtos e estruturas em PRFV (incluindo Gradis de Piso e Degraus Modelo GI-38-38 sob ASME RTP-1 / NBR 15708), integração de skids modulares, cálculo FEA e ensaios de Gamagrafia/Radiografia com Bunker Próprio.",
    };
  }
  if (/(asme|rqps|eps|solda|inspetor|abendi|fbts|abraco|rbc|metrologia|norma|art|confea|nbr)/.test(q)) {
    return {
      specialty: "ESCOPO INTEGRADO — MÚLTIPLAS ESPECIALIDADES",
      text: "Nossa qualificação cobre ASME Seção IX (ed. 2025, obrigatória desde jan/2026), ASME Sec. VIII, ASME B31, ASME RTP-1, AWS D1.1, ABNT NBR 8800 e NBR 6123:2023, 9 faixas RQPS/EPS, 12 perfis de inspetores ABENDI/FBTS/ABRACO, emissão de ART (CONFEA 1.137/2023) e metrologia Rede RBC.",
    };
  }
  if (/(cnpj|araxa|araxá|enderec|endereç|email|e-mail|telefone|whatsapp|horario|horário)/.test(q)) {
    return {
      specialty: "ESCOPO INTEGRADO — MÚLTIPLAS ESPECIALIDADES",
      text: "TECNICA BRASIL MG - LTDA (CNPJ 70.204.766/0001-73) — Travessa Santa Cruz, 1420, Vila Fertiza, Araxá - MG. Atendimento Seg–Sex 07h30–17h30 via comercial@tecnicabrasilmg.com.br ou WhatsApp +55 (12) 98206-3230.",
    };
  }

  return {
    specialty: "ESCOPO INTEGRADO — MÚLTIPLAS ESPECIALIDADES",
    text: "Escopo registrado na triagem. Nossa engenharia analisa desenhos em PDF, DWG e STEP sob sigilo técnico (NDA). Utilize os botões abaixo para encaminhar este resumo diretamente ao engenheiro no WhatsApp, por e-mail ou no formulário completo com anexo.",
  };
}

export function TechnicalChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [detectedSpecialty, setDetectedSpecialty] = useState(DEFAULT_SPECIALTY);
  const endRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        requestAnimationFrame(() => triggerRef.current?.focus());
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const handleClose = () => {
    setOpen(false);
    requestAnimationFrame(() => triggerRef.current?.focus());
  };

  const handleSelectTopic = (topic: QuickTopic) => {
    const ts = Date.now().toString();
    setDetectedSpecialty(topic.specialty);
    setMessages((prev) => [
      ...prev,
      { id: `u-${ts}`, sender: "user", text: topic.label },
      { id: `a-${ts}`, sender: "assistant", text: topic.reply, specialty: topic.specialty },
    ]);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    const ts = Date.now().toString();
    const reply = resolveTechnicalReply(trimmed);
    setDetectedSpecialty(reply.specialty);
    setMessages((prev) => [
      ...prev,
      { id: `u-${ts}`, sender: "user", text: trimmed },
      { id: `a-${ts}`, sender: "assistant", text: reply.text, specialty: reply.specialty },
    ]);
    setInput("");
  };

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE]);
    setInput("");
    setDetectedSpecialty(DEFAULT_SPECIALTY);
  };

  const userNotes = messages
    .filter((m) => m.sender === "user")
    .map((m) => `- ${m.text}`)
    .join("\n")
    .slice(0, 1200);

  const handoffBody = userNotes
    ? `Olá, iniciei uma triagem técnica no portal da Técnica Brasil - MG Industrial (${detectedSpecialty}):\n${userNotes}\n\nGostaria de falar com a engenharia.`
    : "Olá, gostaria de falar com a engenharia da Técnica Brasil - MG Industrial sobre um escopo técnico.";

  return (
    <div className="fixed right-3 bottom-3 z-50 sm:right-4 sm:bottom-4">
      {open ? (
        <div
          id="tech-chat-dialog"
          role="dialog"
          aria-label="Atendimento e Triagem Técnica"
          className="flex h-[540px] max-h-[84vh] w-[calc(100vw-1.5rem)] max-w-[400px] flex-col border border-navy bg-white shadow-xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/15 bg-navy px-4 py-3 text-white">
            <div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 bg-cyan-tech" aria-hidden="true" />
                <span className="font-tech text-xs font-semibold tracking-[0.1em] uppercase">
                  Triagem Técnica · B2B
                </span>
              </div>
              <div className="mt-0.5 text-[11px] text-slate-300">
                Técnica Brasil - MG Industrial
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reiniciar conversa"
                className="inline-flex h-7 w-7 items-center justify-center border border-white/20 text-slate-200 transition-colors hover:border-cyan-tech hover:text-cyan-tech"
              >
                <RotateCcw strokeWidth={1.5} className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Fechar atendimento técnico"
                className="inline-flex h-7 w-7 items-center justify-center border border-white/20 text-slate-200 transition-colors hover:border-cyan-tech hover:text-cyan-tech"
              >
                <X strokeWidth={1.5} className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Conversation Body */}
          <div className="flex-1 space-y-3 overflow-y-auto bg-surface-tech/60 p-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[88%] border px-3.5 py-2.5 text-xs leading-relaxed ${
                    msg.sender === "user"
                      ? "border-navy bg-navy text-white"
                      : "border-line bg-white text-navy"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {/* Quick Topics */}
            <div className="pt-1">
              <div className="mb-2 font-tech text-[10px] font-semibold tracking-[0.12em] text-ink-muted uppercase">
                Atalhos por engenharia
              </div>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_TOPICS.map((topic) => (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => handleSelectTopic(topic)}
                    className="border border-line bg-white px-2.5 py-1.5 text-left font-tech text-[11px] font-medium text-navy transition-colors hover:border-cyan-tech hover:bg-navy hover:text-white"
                  >
                    {topic.label}
                  </button>
                ))}
              </div>
            </div>

            <div ref={endRef} />
          </div>

          {/* Direct Handoff Strip */}
          <div className="grid grid-cols-3 border-t border-line bg-surface-tech text-[10px]">
            <a
              href={`https://wa.me/5512982063230?text=${encodeURIComponent(handoffBody)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1 border-r border-line px-2 py-2 font-tech font-semibold text-navy uppercase transition-colors hover:bg-cyan-tech hover:text-navy"
            >
              <span>WhatsApp</span>
              <ArrowUpRight strokeWidth={1.5} className="h-3 w-3" />
            </a>
            <a
              href={`mailto:comercial@tecnicabrasilmg.com.br?subject=${encodeURIComponent(
                `Triagem Técnica — ${detectedSpecialty}`
              )}&body=${encodeURIComponent(handoffBody)}`}
              className="flex items-center justify-center gap-1 border-r border-line px-2 py-2 font-tech font-semibold text-navy uppercase transition-colors hover:bg-navy hover:text-white"
            >
              <Mail strokeWidth={1.5} className="h-3 w-3 text-cyan-dark" />
              <span>E-mail</span>
            </a>
            <Link
              href={`/contato?especialidade=${encodeURIComponent(detectedSpecialty)}`}
              onClick={handleClose}
              className="flex items-center justify-center gap-1 px-2 py-2 font-tech font-semibold text-navy uppercase transition-colors hover:bg-navy hover:text-white"
            >
              <FileText strokeWidth={1.5} className="h-3 w-3 text-cyan-dark" />
              <span>Anexar CAD</span>
            </Link>
          </div>

          {/* Message Input */}
          <form onSubmit={handleSend} className="flex border-t border-line bg-white p-2.5">
            <label htmlFor="tech-chat-input" className="sr-only">
              Descreva seu escopo ou dúvida técnica
            </label>
            <input
              ref={inputRef}
              id="tech-chat-input"
              type="text"
              maxLength={400}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Digite sua dúvida técnica ou escopo..."
              className="flex-1 border border-line bg-surface-tech px-3 py-2 text-xs text-navy outline-none focus:border-cyan-tech"
            />
            <button
              type="submit"
              aria-label="Enviar mensagem"
              className="ml-2 inline-flex items-center justify-center border border-navy bg-navy px-3 py-2 text-white transition-colors hover:border-cyan-tech hover:bg-navy-muted"
            >
              <Send strokeWidth={1.5} className="h-3.5 w-3.5 text-cyan-tech" />
            </button>
          </form>

          {/* LGPD & Local Processing Notice */}
          <div className="border-t border-line bg-surface-tech px-3 py-1.5 text-[10px] leading-snug text-ink-muted">
            Triagem local sem armazenamento em servidor. Ao encaminhar por WhatsApp ou e-mail,
            aplica-se nossa{" "}
            <Link
              href="/privacidade"
              onClick={handleClose}
              className="font-semibold text-navy underline hover:text-cyan-dark"
            >
              Política de Privacidade (LGPD)
            </Link>
            .
          </div>
        </div>
      ) : (
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls="tech-chat-dialog"
          aria-label="Abrir atendimento técnico"
          className="group inline-flex items-center gap-2 border border-cyan-tech bg-navy px-3.5 py-2 font-tech text-[11px] font-semibold tracking-[0.1em] text-white uppercase shadow-md transition-colors hover:bg-navy-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-tech sm:gap-2.5 sm:px-4 sm:py-2.5 sm:text-xs"
        >
          <span className="h-2 w-2 bg-cyan-tech" aria-hidden="true" />
          <MessageSquare strokeWidth={1.5} className="h-4 w-4 text-cyan-tech" />
          <span className="hidden sm:inline">Atendimento Técnico</span>
          <span className="sm:hidden">Engenharia</span>
        </button>
      )}
    </div>
  );
}
