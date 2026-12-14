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

const QUICK_TOPICS: QuickTopic[] = [
  {
    id: "caldeiraria",
    label: "Caldeiraria, Spools, PRFV e Skids",
    specialty: "MOD-02 // CALDEIRARIA",
    reply:
      "Atuamos em pipe shop e caldeiraria pesada (spools 2\" a 38\" em aço carbono, liga, inox e PEAD), equipamentos e estruturas em PRFV, tanques, vasos, lavadores, trocadores e integração de skids modulares. Acervo com 9 faixas RQPS/EPS sob ASME Seção IX (ed. 2025) e ASME Seção VIII/B31.",
  },
  {
    id: "usinagem",
    label: "Usinagem e Engenharia Reversa",
    specialty: "MOD-01 // USINAGEM",
    reply:
      "Executamos tornearia pesada, fresamento, mandrilhamento, recuperação dimensional, revestimentos e engenharia reversa (nacionalização de equipamentos) com tolerância de ±0,01 mm e instrumentos calibrados na Rede RBC.",
  },
  {
    id: "manutencao",
    label: "Manutenção e Parada Geral",
    specialty: "MOD-03 // MANUTENÇÃO INDUSTRIAL",
    reply:
      "Mobilizamos equipes multidisciplinares para paradas gerais programadas (caldeiraria, mecânica, compressores, laminação e reparos em PRFV in loco), sob PGR/PCMSO rigorosos, APR e cultura de zero acidentes.",
  },
  {
    id: "eletromecanica",
    label: "Elétrica, Automação e Civil",
    specialty: "MOD-04 // MONTAGENS ELETROMECÂNICAS",
    reply:
      "Integramos montagem eletromecânica, instalações elétricas industriais (NR-10/SEP), instrumentação/CLPs e bases civis/fundações com compatibilização de quadro de cargas e chumbadores.",
  },
  {
    id: "normas",
    label: "Normas ASME IX, RQPS e Rede RBC",
    specialty: "ESCOPO INTEGRADO — MÚLTIPLAS ESPECIALIDADES",
    reply:
      "Seguimos ASME Seção IX (BPVC ed. 2025 — obrigatória desde jan/2026), ASME Sec. VIII, ASME B31, AWS D1.1, ABNT NBR 8800 e NBR 6123:2023 (vento/FEA), emissão de ART (CONFEA 1.137/2023), 12 perfis de inspetores ABENDI/FBTS/ABRACO e metrologia Rede RBC.",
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
  text: "Canal de Triagem Técnica da Técnica Brasil - MG Industrial. Selecione um tema abaixo ou descreva seu escopo para resposta imediata e encaminhamento direto à nossa engenharia.",
};

function resolveTechnicalReply(input: string): { text: string; specialty: string } {
  const q = input.toLowerCase();

  if (/(asme|rqps|eps|solda|inspetor|abendi|fbts|abraco|rbc|metrologia|norma|art|confea|nbr)/.test(q)) {
    return {
      specialty: "MOD-02 // CALDEIRARIA",
      text: "Nossa qualificação cobre ASME Seção IX (ed. 2025, obrigatória desde jan/2026), ASME Sec. VIII, ASME B31, AWS D1.1, ABNT NBR 8800 e NBR 6123:2023, 9 faixas RQPS/EPS (A106 Gr. B, A333 Gr. 6, P11, P5, P9, Inox 304L/317L/347 e Super Austenítico), 12 perfis de inspetores ABENDI/FBTS/ABRACO e instrumentos calibrados na Rede RBC.",
    };
  }
  if (/(prfv|fibra|pead|caldeiraria|spool|vaso|tanque|skid|lavador|trocador|retrofit|fea|calculo)/.test(q)) {
    return {
      specialty: "MOD-02 // CALDEIRARIA",
      text: "Nossa unidade Industrial executa caldeiraria pesada, spools (aço carbono, liga, inox e PEAD), equipamentos e tubulações em PRFV, integração de skids modulares, retrofit industrial e memórias de cálculo estrutural (ELU/ELS e análise FEA) com emissão de ART.",
    };
  }
  if (/(usinagem|torno|eixo|reversa|nacionaliza|peca|peça|fresa)/.test(q)) {
    return {
      specialty: "MOD-01 // USINAGEM",
      text: "A unidade Mecânica atende usinagem de precisão (±0,01 mm), recuperação dimensional, revestimentos anti-desgaste e engenharia reversa para nacionalização de equipamentos com relatório dimensional rastreado na Rede RBC.",
    };
  }
  if (/(parada|manuten|compressor|caldeira|preventiva|corretiva|pgr|pcmso|seguranca|segurança)/.test(q)) {
    return {
      specialty: "MOD-03 // MANUTENÇÃO INDUSTRIAL",
      text: "Atuamos em paradas gerais industriais e manutenção contínua (mecânica, caldeiraria, compressores e reparos em PRFV), com equipes habilitadas em todas as NRs, PGR/PCMSO rigorosos e foco em zero acidentes.",
    };
  }
  if (/(eletric|elétric|automac|automaç|clp|instrument|civil|base|fundac|fundaç|chumbador)/.test(q)) {
    return {
      specialty: "MOD-04 // MONTAGENS ELETROMECÂNICAS",
      text: "Integramos Elétrica (NR-10/SEP, painéis e CCMs), Automação (instrumentação de campo, malhas e CLPs) e Civil industrial (bases de equipamentos, chumbadores e compatibilização de quadros de carga).",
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
  const [detectedSpecialty, setDetectedSpecialty] = useState("MOD-02 // CALDEIRARIA");
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open]);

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
  };

  const userNotes = messages
    .filter((m) => m.sender === "user")
    .map((m) => `- ${m.text}`)
    .join("\n");

  const handoffBody = userNotes
    ? `Olá, iniciei uma triagem técnica no portal da Técnica Brasil - MG Industrial (${detectedSpecialty}):\n${userNotes}\n\nGostaria de falar com a engenharia.`
    : "Olá, gostaria de falar com a engenharia da Técnica Brasil - MG Industrial sobre um escopo técnico.";

  return (
    <div className="fixed right-3 bottom-3 z-50 sm:right-4 sm:bottom-4">
      {open ? (
        <div
          role="dialog"
          aria-label="Atendimento e Triagem Técnica"
          className="flex h-[520px] max-h-[82vh] w-[calc(100vw-1.5rem)] max-w-[390px] flex-col border border-navy bg-white shadow-xl"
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
                onClick={() => setOpen(false)}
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
                Atalhos técnicos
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
              onClick={() => setOpen(false)}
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
              id="tech-chat-input"
              type="text"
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
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Abrir atendimento técnico"
          className="group inline-flex items-center gap-2.5 border border-cyan-tech bg-navy px-4 py-2.5 font-tech text-xs font-semibold tracking-[0.1em] text-white uppercase shadow-md transition-colors hover:bg-navy-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-tech"
        >
          <span className="h-2 w-2 bg-cyan-tech" aria-hidden="true" />
          <MessageSquare strokeWidth={1.5} className="h-4 w-4 text-cyan-tech" />
          <span>Atendimento Técnico</span>
        </button>
      )}
    </div>
  );
}
