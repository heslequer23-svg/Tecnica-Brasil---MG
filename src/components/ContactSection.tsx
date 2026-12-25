"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Clock,
  Mail,
  Phone,
  Upload,
  FileText,
  X,
  CheckSquare,
  AlertTriangle,
  ArrowRight,
  Send,
  Copy,
  Check,
  MessageSquare,
} from "lucide-react";

const ALLOWED_EXTENSIONS = [".pdf", ".dwg", ".step", ".stp", ".dxf", ".igs", ".zip"];
const DANGEROUS_DOUBLE_EXT = /\.(exe|bat|cmd|com|msi|js|mjs|cjs|vbs|ps1|sh|php|html|htm|svg)\.[a-z0-9]+$/i;
const MAX_FILE_SIZE_BYTES = 25 * 1024 * 1024;
const RFQ_ENDPOINT = process.env.NEXT_PUBLIC_RFQ_ENDPOINT || "";

interface ContactSectionProps {
  selectedSpecialty: string;
  onChangeSpecialty: (val: string) => void;
  selectedSegment: string;
  onChangeSegment: (val: string) => void;
}

export const SPECIALTY_OPTIONS = [
  "MOD-01 // USINAGEM & MECÂNICA",
  "MOD-02 // CALDEIRARIA & INDUSTRIAL",
  "MOD-03 // MANUTENÇÃO INDUSTRIAL",
  "MOD-04 // ELÉTRICA INDUSTRIAL",
  "MOD-05 // AUTOMAÇÃO & INSTRUMENTAÇÃO",
  "MOD-06 // CIVIL INDUSTRIAL",
  "ESCOPO INTEGRADO — MÚLTIPLAS ESPECIALIDADES",
] as const;

const LEGACY_SPECIALTY_MAP: Record<string, string> = {
  "MOD-01 // USINAGEM": "MOD-01 // USINAGEM & MECÂNICA",
  "MOD-02 // CALDEIRARIA": "MOD-02 // CALDEIRARIA & INDUSTRIAL",
  "MOD-04 // MONTAGENS ELETROMECÂNICAS": "MOD-04 // ELÉTRICA INDUSTRIAL",
};

export const SEGMENT_OPTIONS = [
  "Mineração",
  "Fertilizantes",
  "Química",
  "Petroquímica",
  "Siderurgia",
  "Papel e Celulose",
  "Energia",
  "Indústria em Geral",
] as const;

export function normalizeSpecialtyParam(raw: string | null): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  const mapped = LEGACY_SPECIALTY_MAP[trimmed] || trimmed;
  return (SPECIALTY_OPTIONS as readonly string[]).includes(mapped) ? mapped : null;
}

export function normalizeSegmentParam(raw: string | null): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  return (SEGMENT_OPTIONS as readonly string[]).includes(trimmed) ? trimmed : null;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function ContactSection({
  selectedSpecialty,
  onChangeSpecialty,
  selectedSegment,
  onChangeSegment,
}: ContactSectionProps) {
  const formRef = useRef<HTMLFormElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const announcerRef = useRef<HTMLDivElement | null>(null);

  const [attachment, setAttachment] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [deliveryStatus, setDeliveryStatus] = useState<"webhook" | "direct" | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [submittedProtocol, setSubmittedProtocol] = useState<string | null>(null);
  const [formSummary, setFormSummary] = useState<{
    name: string;
    company: string;
    email: string;
    phone: string;
    specialty: string;
    segment: string;
    scope: string;
    fileName?: string;
  } | null>(null);

  const baseId = useId();
  const nameId = `${baseId}-name`;
  const companyId = `${baseId}-company`;
  const emailId = `${baseId}-email`;
  const phoneId = `${baseId}-phone`;
  const specialtyId = `${baseId}-specialty`;
  const segmentId = `${baseId}-segment`;
  const scopeId = `${baseId}-scope`;
  const fileId = `${baseId}-file`;

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const supportsUserInvalid = CSS.supports("selector(:user-invalid)");
    const dirtyState = new WeakMap<Element, { interacted: boolean; blurred: boolean }>();
    const flagged = new WeakSet<Element>();
    const announced = new WeakSet<Element>();
    let announceTimer: ReturnType<typeof setTimeout> | undefined;
    let lastAnnouncedEl: Element | null = null;

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
      else el.removeAttribute("aria-describedby");
    };

    const announceError = (el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) => {
      const errorId = el.dataset.error;
      if (!errorId || !announcerRef.current) return;
      const errorNode = document.getElementById(errorId);
      if (!errorNode) return;
      const labelText = el.labels?.[0]?.textContent?.trim() || "";
      clearTimeout(announceTimer);
      announcerRef.current.textContent = "";
      lastAnnouncedEl = el;
      announceTimer = setTimeout(() => {
        if (announcerRef.current) {
          announcerRef.current.textContent = `${labelText ? `${labelText}: ` : ""}${errorNode.textContent?.trim() || ""}`;
        }
      }, 450);
    };

    const syncField = (
      target: EventTarget | null,
      announce = false,
      forceInvalidCheck = false
    ) => {
      if (
        !(
          target instanceof HTMLInputElement ||
          target instanceof HTMLSelectElement ||
          target instanceof HTMLTextAreaElement
        )
      ) {
        return;
      }
      if (target.type === "file") return;

      let invalid = false;
      if (supportsUserInvalid) {
        invalid = target.matches(":user-invalid");
      } else {
        const state = dirtyState.get(target);
        if (forceInvalidCheck || (state?.interacted && state?.blurred)) {
          invalid = !target.validity.valid;
          target.classList.toggle("user-invalid-fallback", invalid);
          target.classList.toggle("user-valid-fallback", !invalid);
        }
      }

      if (invalid) {
        if (announce && !announced.has(target)) {
          announceError(target);
          announced.add(target);
        }
        target.setAttribute("aria-invalid", "true");
        linkError(target, true);
        flagged.add(target);
      } else if (flagged.has(target) || target.getAttribute("aria-invalid") !== "true") {
        target.setAttribute("aria-invalid", "false");
        linkError(target, false);
        flagged.delete(target);
        announced.delete(target);
        if (lastAnnouncedEl === target && announcerRef.current) {
          clearTimeout(announceTimer);
          announcerRef.current.textContent = "";
        }
      }
    };

    form.querySelectorAll("input, select, textarea").forEach((el) => {
      if (el instanceof HTMLInputElement && el.type === "file") return;
      el.setAttribute("aria-invalid", "false");
    });

    const onBlur = (e: FocusEvent) => {
      if (e.target instanceof Element) {
        const st = dirtyState.get(e.target) || { interacted: false, blurred: false };
        st.blurred = true;
        dirtyState.set(e.target, st);
      }
      syncField(e.target, true);
    };

    const onInput = (e: Event) => {
      if (e.target instanceof Element) {
        const st = dirtyState.get(e.target) || { interacted: false, blurred: false };
        st.interacted = true;
        dirtyState.set(e.target, st);
      }
      syncField(e.target, false);
    };

    const onChange = (e: Event) => {
      if (e.target instanceof Element) {
        const st = dirtyState.get(e.target) || { interacted: false, blurred: false };
        st.interacted = true;
        dirtyState.set(e.target, st);
      }
      syncField(e.target, true);
    };

    const onInvalid = (e: Event) => {
      if (e.target instanceof Element) {
        announced.add(e.target);
        dirtyState.set(e.target, { interacted: true, blurred: true });
      }
      syncField(e.target, false, true);
    };

    form.addEventListener("blur", onBlur, true);
    form.addEventListener("input", onInput);
    form.addEventListener("change", onChange, true);
    form.addEventListener("invalid", onInvalid, true);

    return () => {
      clearTimeout(announceTimer);
      form.removeEventListener("blur", onBlur, true);
      form.removeEventListener("input", onInput);
      form.removeEventListener("change", onChange, true);
      form.removeEventListener("invalid", onInvalid, true);
    };
  }, [submittedProtocol]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFileError(null);
    if (!file) {
      setAttachment(null);
      return;
    }

    const lowerName = file.name.toLowerCase();
    const validExt = ALLOWED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
    if (!validExt || DANGEROUS_DOUBLE_EXT.test(lowerName)) {
      setFileError("Formato não permitido. Utilize PDF, DWG, STEP (STP), DXF, IGS ou ZIP.");
      setAttachment(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    if (file.size === 0) {
      setFileError("O arquivo selecionado está vazio (0 bytes). Verifique o desenho antes de anexar.");
      setAttachment(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setFileError("Arquivo excede o limite de 25 MB. Comprima em ZIP ou envie link no escopo.");
      setAttachment(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    setAttachment(file);
  };

  const handleRemoveFile = () => {
    setAttachment(null);
    setFileError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const buildFormattedDossier = (
    protocol: string,
    summary: {
      name: string;
      company: string;
      email: string;
      phone: string;
      specialty: string;
      segment: string;
      scope: string;
      fileName?: string;
    }
  ) => {
    const lines = [
      `SOLICITACAO DE COTACAO TECNICA — ${protocol}`,
      `Tecnica Brasil - MG Industrial (CNPJ 70.204.766/0001-73)`,
      `--------------------------------------------------`,
      `Responsavel: ${summary.name}`,
      `Empresa / Planta: ${summary.company}`,
      `E-mail: ${summary.email}`,
      `Telefone / WhatsApp: ${summary.phone}`,
      `Especialidade: ${summary.specialty}`,
      `Segmento Industrial: ${summary.segment}`,
      summary.fileName ? `Anexo de Referencia: ${summary.fileName}` : `Anexo de Referencia: Nenhum`,
      `--------------------------------------------------`,
      `Escopo Tecnico:`,
      summary.scope,
    ];
    return lines.join("\n");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    const nameEl = form.elements.namedItem("name") as HTMLInputElement | null;
    const companyEl = form.elements.namedItem("company") as HTMLInputElement | null;
    const phoneEl = form.elements.namedItem("phone") as HTMLInputElement | null;
    const scopeEl = form.elements.namedItem("scope") as HTMLTextAreaElement | null;

    if (nameEl) {
      nameEl.setCustomValidity(
        nameEl.value.trim().length < 3 ? "Informe o nome completo do responsável (mínimo 3 caracteres)." : ""
      );
    }
    if (companyEl) {
      companyEl.setCustomValidity(
        companyEl.value.trim().length < 2 ? "Informe a empresa ou planta industrial solicitante." : ""
      );
    }
    if (phoneEl) {
      const digits = phoneEl.value.replace(/\D/g, "");
      phoneEl.setCustomValidity(
        digits.length < 8 ? "Informe um telefone de contato válido com DDD (mínimo 8 dígitos)." : ""
      );
    }
    if (scopeEl) {
      scopeEl.setCustomValidity(
        scopeEl.value.trim().length < 15 ? "Detalhe as especificações técnicas do projeto (mínimo 15 caracteres)." : ""
      );
    }

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const protocolYear = new Date().getFullYear();
    const protocol = `TB-MG-${protocolYear}-${randomCode}`;
    const summary = {
      name: String(data.get("name") || "").trim(),
      company: String(data.get("company") || "").trim(),
      email: String(data.get("email") || "").trim(),
      phone: String(data.get("phone") || "").trim(),
      specialty: String(data.get("specialty") || selectedSpecialty),
      segment: String(data.get("segment") || selectedSegment),
      scope: String(data.get("scope") || "").trim(),
      fileName: attachment?.name,
    };

    setSubmitting(true);
    let sentViaWebhook = false;

    if (RFQ_ENDPOINT) {
      try {
        const payload = new FormData();
        payload.append("protocol", protocol);
        payload.append("name", summary.name);
        payload.append("company", summary.company);
        payload.append("email", summary.email);
        payload.append("phone", summary.phone);
        payload.append("specialty", summary.specialty);
        payload.append("segment", summary.segment);
        payload.append("scope", summary.scope);
        if (attachment) payload.append("technicalFile", attachment);

        const res = await fetch(RFQ_ENDPOINT, {
          method: "POST",
          body: payload,
          headers: { Accept: "application/json" },
        });
        if (res.ok) {
          sentViaWebhook = true;
        }
      } catch {
        sentViaWebhook = false;
      }
    }

    setSubmitting(false);
    setDeliveryStatus(sentViaWebhook ? "webhook" : "direct");
    setSubmittedProtocol(protocol);
    setFormSummary(summary);
  };

  const handleCopySummary = async () => {
    if (!submittedProtocol || !formSummary) return;
    try {
      await navigator.clipboard.writeText(buildFormattedDossier(submittedProtocol, formSummary));
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      setCopiedSummary(false);
    }
  };

  const handleReset = () => {
    setSubmittedProtocol(null);
    setFormSummary(null);
    setAttachment(null);
    setFileError(null);
    setDeliveryStatus(null);
    setCopiedSummary(false);
  };

  return (
    <section id="contato" className="relative bg-transparent py-14 lg:py-20">
      <div ref={announcerRef} aria-live="polite" className="visually-hidden" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-line pb-8 lg:flex-row lg:items-end">
          <div>
            <span className="font-tech text-xs font-semibold tracking-[0.14em] text-cyan-dark uppercase">
              Contato Técnico e Comercial
            </span>
            <h1 className="mt-2.5 font-display text-3xl font-extrabold tracking-[-0.02em] text-navy uppercase sm:text-4xl">
              Solicite uma cotação técnica B2B
            </h1>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-ink-muted">
            Selecione a especialidade e o segmento da sua operação, anexe desenhos técnicos em
            PDF, DWG ou STEP e receba análise direta da nossa equipe de engenharia.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: Official Company Info */}
          <div className="flex flex-col justify-between border border-line bg-white lg:col-span-5">
            <div>
              <div className="flex items-center justify-between border-b border-line bg-navy px-6 py-4 font-tech text-xs font-semibold tracking-[0.1em] text-white uppercase">
                <span>Base Operacional · Araxá - MG</span>
                <span className="text-cyan-tech">Matriz</span>
              </div>

              <div className="divide-y divide-line px-6">
                <div className="py-5">
                  <div className="font-tech text-[11px] font-semibold tracking-[0.12em] text-ink-muted uppercase">
                    IDENTIFICAÇÃO EMPRESARIAL (RFB)
                  </div>
                  <p className="mt-1 font-display text-sm font-extrabold tracking-tight text-navy uppercase">
                    TÉCNICA BRASIL MG - LTDA
                  </p>
                  <p className="mt-0.5 font-tech text-xs font-semibold text-cyan-dark uppercase">
                    TÉCNICA BRASIL - MANUTENÇÃO INDUSTRIAL
                  </p>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-tech text-xs text-ink-muted">
                    <span>CNPJ: 70.204.766/0001-73</span>
                    <span>SITUAÇÃO: ATIVA</span>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-5">
                  <MapPin strokeWidth={1.5} className="mt-0.5 h-5 w-5 shrink-0 text-cyan-tech" />
                  <div>
                    <div className="font-tech text-[11px] font-semibold tracking-[0.12em] text-ink-muted uppercase">
                      ENDEREÇO MATRIZ
                    </div>
                    <p className="mt-1 text-sm font-medium text-navy">
                      Travessa Santa Cruz, 1420 — Vila Fertiza
                    </p>
                    <p className="mt-0.5 font-tech text-xs text-ink-muted">
                      Araxá - MG · CEP 38.184-246 · Brasil
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-5">
                  <Phone strokeWidth={1.5} className="mt-0.5 h-5 w-5 shrink-0 text-cyan-tech" />
                  <div>
                    <div className="font-tech text-[11px] font-semibold tracking-[0.12em] text-ink-muted uppercase">
                      TELEFONE / WHATSAPP COMERCIAL
                    </div>
                    <a
                      href="tel:+5512982063230"
                      className="mt-1 inline-block text-sm font-medium text-navy hover:text-cyan-dark"
                    >
                      +55 (12) 98206-3230
                    </a>
                    <div className="mt-2">
                      <a
                        href="https://wa.me/5512982063230?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20uma%20cota%C3%A7%C3%A3o%20t%C3%A9cnica%20com%20a%20T%C3%A9cnica%20Brasil%20-%20MG%20Industrial."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border border-navy bg-navy px-3 py-1.5 font-tech text-[10px] font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:border-cyan-tech hover:bg-navy-muted"
                      >
                        <span>ATENDIMENTO VIA WHATSAPP</span>
                        <ArrowRight strokeWidth={1.5} className="h-3 w-3 text-cyan-tech" />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-5">
                  <Mail strokeWidth={1.5} className="mt-0.5 h-5 w-5 shrink-0 text-cyan-tech" />
                  <div>
                    <div className="font-tech text-[11px] font-semibold tracking-[0.12em] text-ink-muted uppercase">
                      E-MAIL COMERCIAL &amp; ORÇAMENTOS
                    </div>
                    <a
                      href="mailto:comercial@tecnicabrasilmg.com.br"
                      className="mt-1 inline-block text-sm font-medium text-navy hover:text-cyan-dark"
                    >
                      comercial@tecnicabrasilmg.com.br
                    </a>
                    <p className="mt-0.5 text-xs text-ink-muted">
                      Envio direto de memoriais e desenhos técnicos pelo formulário ao lado.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-5">
                  <Clock strokeWidth={1.5} className="mt-0.5 h-5 w-5 shrink-0 text-cyan-tech" />
                  <div>
                    <div className="font-tech text-[11px] font-semibold tracking-[0.12em] text-ink-muted uppercase">
                      HORÁRIO OPERACIONAL
                    </div>
                    <p className="mt-1 text-sm font-medium text-navy">
                      Segunda a Sexta — 07h30 às 17h30 (BRT)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-line bg-surface-tech p-6">
              <div className="h-[2px] w-12 bg-cyan-tech" aria-hidden="true" />
              <p className="mt-4 text-xs leading-relaxed text-ink-muted">
                &ldquo;Na engenharia pesada, cada milímetro e cada especificação definem a
                confiabilidade de toda uma operação. Na Técnica Brasil - MG Industrial, unimos mais
                de 30 anos de rigor técnico, solidez estrutural e precisão operacional.&rdquo;
              </p>
            </div>
          </div>

          {/* Right Column: B2B Technical RFQ Form */}
          <div className="border border-line bg-white lg:col-span-7">
            <div className="flex items-center justify-between border-b border-line bg-surface-tech px-6 py-4 font-tech text-xs font-semibold tracking-[0.1em] text-navy uppercase">
              <span>Formulário de Cotação Técnica</span>
              <span className="text-cyan-dark">Atendimento B2B</span>
            </div>

            {submittedProtocol && formSummary ? (
              <div className="p-8 sm:p-10" role="status" aria-live="polite">
                <div className="inline-flex items-center gap-2 border border-navy bg-navy px-3 py-1.5 font-tech text-xs font-semibold tracking-[0.14em] text-white uppercase">
                  <CheckSquare strokeWidth={1.5} className="h-4 w-4 text-cyan-tech" />
                  <span>
                    {deliveryStatus === "webhook"
                      ? "SOLICITAÇÃO ENVIADA À ENGENHARIA"
                      : "DOSSIÊ TÉCNICO PRONTO PARA ENVIO"}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-extrabold text-navy uppercase">
                  PROTOCOLO {submittedProtocol}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  A especificação técnica de <strong className="text-navy">{formSummary.name}</strong>{" "}
                  ({formSummary.company}) foi estruturada para a especialidade{" "}
                  <strong className="text-navy">{formSummary.specialty}</strong> — segmento{" "}
                  <strong className="text-navy">{formSummary.segment}</strong>.
                  {deliveryStatus !== "webhook" &&
                    " Escolha abaixo o canal imediato para encaminhar este protocolo à nossa equipe comercial."}
                </p>

                {formSummary.fileName && (
                  <div className="mt-4 flex flex-wrap items-center gap-2 border border-line bg-surface-tech px-3.5 py-2.5 text-xs text-navy">
                    <FileText strokeWidth={1.5} className="h-4 w-4 shrink-0 text-cyan-tech" />
                    <span className="font-tech font-semibold">
                      DESENHO SELECIONADO: {formSummary.fileName}
                    </span>
                    {deliveryStatus !== "webhook" && (
                      <span className="text-ink-muted">
                        (anexe o arquivo diretamente no e-mail ou WhatsApp ao concluir o envio)
                      </span>
                    )}
                  </div>
                )}

                {/* Direct Real Dispatch Actions */}
                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <a
                    href={`mailto:comercial@tecnicabrasilmg.com.br?subject=${encodeURIComponent(
                      `Cotação Técnica [${submittedProtocol}] — ${formSummary.company} (${formSummary.specialty})`
                    )}&body=${encodeURIComponent(
                      buildFormattedDossier(submittedProtocol, formSummary)
                    )}`}
                    className="inline-flex items-center justify-center gap-2 border border-navy bg-navy px-4 py-3 font-tech text-xs font-semibold tracking-[0.08em] text-white uppercase transition-colors hover:border-cyan-tech hover:bg-navy-muted"
                  >
                    <Send strokeWidth={1.5} className="h-3.5 w-3.5 text-cyan-tech" />
                    <span>Enviar por E-mail</span>
                  </a>

                  <a
                    href={`https://wa.me/5512982063230?text=${encodeURIComponent(
                      buildFormattedDossier(submittedProtocol, formSummary)
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 border border-cyan-tech bg-cyan-tech/10 px-4 py-3 font-tech text-xs font-semibold tracking-[0.08em] text-navy uppercase transition-colors hover:bg-cyan-tech hover:text-navy"
                  >
                    <MessageSquare strokeWidth={1.5} className="h-3.5 w-3.5 text-navy" />
                    <span>Enviar via WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center justify-center gap-2 border border-line bg-surface-tech px-4 py-3 font-tech text-xs font-semibold tracking-[0.08em] text-navy uppercase transition-colors hover:border-navy"
                  >
                    {copiedSummary ? (
                      <>
                        <Check strokeWidth={1.5} className="h-3.5 w-3.5 text-cyan-dark" />
                        <span>Resumo Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy strokeWidth={1.5} className="h-3.5 w-3.5 text-cyan-dark" />
                        <span>Copiar Resumo</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-3 border-t border-line pt-6 sm:grid-cols-3">
                  <div className="border border-line bg-surface-tech p-3.5">
                    <div className="font-tech text-[10px] font-semibold tracking-[0.12em] text-cyan-dark uppercase">
                      ETAPA 01
                    </div>
                    <div className="mt-1 font-tech text-xs font-semibold text-navy uppercase">
                      Triagem de Engenharia
                    </div>
                    <p className="mt-1 text-[11px] text-ink-muted">
                      Revisão de normas, ligas e desenhos em até 24h úteis.
                    </p>
                  </div>
                  <div className="border border-line bg-surface-tech p-3.5">
                    <div className="font-tech text-[10px] font-semibold tracking-[0.12em] text-cyan-dark uppercase">
                      ETAPA 02
                    </div>
                    <div className="mt-1 font-tech text-xs font-semibold text-navy uppercase">
                      Alinhamento Técnico
                    </div>
                    <p className="mt-1 text-[11px] text-ink-muted">
                      Validação de prazos, tolerâncias e logística em MG/BR.
                    </p>
                  </div>
                  <div className="border border-line bg-surface-tech p-3.5">
                    <div className="font-tech text-[10px] font-semibold tracking-[0.12em] text-cyan-dark uppercase">
                      ETAPA 03
                    </div>
                    <div className="mt-1 font-tech text-xs font-semibold text-navy uppercase">
                      Proposta Formal
                    </div>
                    <p className="mt-1 text-[11px] text-ink-muted">
                      Envio do orçamento técnico com cronograma executivo.
                    </p>
                  </div>
                </div>

                <div className="mt-8 border-t border-line pt-6">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 border border-navy bg-white px-5 py-3 font-tech text-xs font-semibold tracking-[0.14em] text-navy uppercase transition-colors hover:bg-navy hover:text-white"
                  >
                    <span>ENVIAR NOVA ESPECIFICAÇÃO</span>
                  </button>
                </div>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="p-6 sm:p-8">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Especialidade */}
                  <div>
                    <label
                      htmlFor={specialtyId}
                      className="block font-tech text-[11px] font-semibold tracking-[0.12em] text-navy uppercase"
                    >
                      Especialidade *
                    </label>
                    <select
                      id={specialtyId}
                      name="specialty"
                      required
                      value={selectedSpecialty}
                      onChange={(e) => onChangeSpecialty(e.target.value)}
                      data-error={`${specialtyId}-err`}
                      className="tech-input mt-1.5"
                    >
                      {SPECIALTY_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <div id={`${specialtyId}-err`} className="field-error-msg">
                      <AlertTriangle strokeWidth={1.5} className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Erro: Selecione a especialidade técnica.</span>
                    </div>
                  </div>

                  {/* Segmento */}
                  <div>
                    <label
                      htmlFor={segmentId}
                      className="block font-tech text-[11px] font-semibold tracking-[0.12em] text-navy uppercase"
                    >
                      Segmento Industrial *
                    </label>
                    <select
                      id={segmentId}
                      name="segment"
                      required
                      value={selectedSegment}
                      onChange={(e) => onChangeSegment(e.target.value)}
                      data-error={`${segmentId}-err`}
                      className="tech-input mt-1.5"
                    >
                      {SEGMENT_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <div id={`${segmentId}-err`} className="field-error-msg">
                      <AlertTriangle strokeWidth={1.5} className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Erro: Selecione o segmento da operação.</span>
                    </div>
                  </div>

                  {/* Nome */}
                  <div>
                    <label
                      htmlFor={nameId}
                      className="block font-tech text-[11px] font-semibold tracking-[0.12em] text-navy uppercase"
                    >
                      Responsável Técnico / Nome *
                    </label>
                    <input
                      id={nameId}
                      name="name"
                      type="text"
                      required
                      minLength={3}
                      maxLength={120}
                      onInput={(e) => e.currentTarget.setCustomValidity("")}
                      autoComplete="name"
                      placeholder="Eng. Carlos Andrade"
                      data-error={`${nameId}-err`}
                      className="tech-input mt-1.5"
                    />
                    <div id={`${nameId}-err`} className="field-error-msg">
                      <AlertTriangle strokeWidth={1.5} className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Erro: Informe o nome completo do responsável (mínimo 3 caracteres).</span>
                    </div>
                  </div>

                  {/* Empresa */}
                  <div>
                    <label
                      htmlFor={companyId}
                      className="block font-tech text-[11px] font-semibold tracking-[0.12em] text-navy uppercase"
                    >
                      Empresa / Planta Industrial *
                    </label>
                    <input
                      id={companyId}
                      name="company"
                      type="text"
                      required
                      minLength={2}
                      maxLength={120}
                      onInput={(e) => e.currentTarget.setCustomValidity("")}
                      autoComplete="organization"
                      placeholder="Mineradora / Siderúrgica / Indústria"
                      data-error={`${companyId}-err`}
                      className="tech-input mt-1.5"
                    />
                    <div id={`${companyId}-err`} className="field-error-msg">
                      <AlertTriangle strokeWidth={1.5} className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Erro: Informe a empresa ou planta industrial solicitante.</span>
                    </div>
                  </div>

                  {/* E-mail */}
                  <div>
                    <label
                      htmlFor={emailId}
                      className="block font-tech text-[11px] font-semibold tracking-[0.12em] text-navy uppercase"
                    >
                      E-mail Corporativo *
                    </label>
                    <span id={`${emailId}-hint`} className="mt-0.5 block text-[11px] text-ink-muted">
                      Formato: nome@empresa.com.br
                    </span>
                    <input
                      id={emailId}
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="engenharia@suaempresa.com.br"
                      aria-describedby={`${emailId}-hint`}
                      data-error={`${emailId}-err`}
                      className="tech-input mt-1"
                    />
                    <div id={`${emailId}-err`} className="field-error-msg">
                      <AlertTriangle strokeWidth={1.5} className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Erro: Informe um e-mail corporativo válido no formato nome@empresa.com.</span>
                    </div>
                  </div>

                  {/* Telefone */}
                  <div>
                    <label
                      htmlFor={phoneId}
                      className="block font-tech text-[11px] font-semibold tracking-[0.12em] text-navy uppercase"
                    >
                      Telefone / WhatsApp Corporativo *
                    </label>
                    <span id={`${phoneId}-hint`} className="mt-0.5 block text-[11px] text-ink-muted">
                      Com DDD — Ex.: (34) 99999-0000
                    </span>
                    <input
                      id={phoneId}
                      name="phone"
                      type="tel"
                      required
                      minLength={8}
                      maxLength={24}
                      pattern="[0-9()+.\-\s]{8,24}"
                      onInput={(e) => e.currentTarget.setCustomValidity("")}
                      autoComplete="tel"
                      placeholder="(34) 99999-0000"
                      aria-describedby={`${phoneId}-hint`}
                      data-error={`${phoneId}-err`}
                      className="tech-input mt-1"
                    />
                    <div id={`${phoneId}-err`} className="field-error-msg">
                      <AlertTriangle strokeWidth={1.5} className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Erro: Informe um telefone de contato com DDD.</span>
                    </div>
                  </div>
                </div>

                {/* Descrição Técnica */}
                <div className="mt-5">
                  <label
                    htmlFor={scopeId}
                    className="block font-tech text-[11px] font-semibold tracking-[0.12em] text-navy uppercase"
                  >
                    Descrição Técnica do Projeto / Escopo *
                  </label>
                  <span id={`${scopeId}-hint`} className="mt-0.5 block text-[11px] text-ink-muted">
                    Informe dimensões, material, norma aplicável, volume e prazo desejado.
                  </span>
                  <textarea
                    id={scopeId}
                    name="scope"
                    rows={4}
                    required
                    minLength={15}
                    maxLength={2500}
                    onInput={(e) => e.currentTarget.setCustomValidity("")}
                    placeholder="Ex.: Usinagem e recuperação de eixo em aço SAE 4340 ou caldeiraria pesada para parada programada em Araxá/MG..."
                    aria-describedby={`${scopeId}-hint`}
                    data-error={`${scopeId}-err`}
                    className="tech-input mt-1 resize-y"
                  />
                  <div id={`${scopeId}-err`} className="field-error-msg">
                    <AlertTriangle strokeWidth={1.5} className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Erro: Detalhe as especificações técnicas do projeto (mínimo 15 caracteres).</span>
                  </div>
                </div>

                {/* Anexo de Projeto / Desenho */}
                <div className="mt-5">
                  <label
                    htmlFor={fileId}
                    className="block font-tech text-[11px] font-semibold tracking-[0.12em] text-navy uppercase"
                  >
                    Anexar Projeto / Desenho Técnico (PDF, DWG, STEP)
                  </label>

                  <div className="mt-1.5 border border-dashed border-slate-300 bg-surface-tech p-4 transition-colors hover:border-cyan-tech focus-within:border-navy focus-within:outline-2 focus-within:outline-cyan-tech">
                    <input
                      ref={fileInputRef}
                      id={fileId}
                      name="technicalFile"
                      type="file"
                      accept=".pdf,.dwg,.step,.stp,.dxf,.igs,.zip"
                      onChange={handleFileChange}
                      className="sr-only"
                    />

                    {attachment ? (
                      <div className="flex items-center justify-between gap-3 border border-line bg-white px-3 py-2.5">
                        <div className="flex min-w-0 items-center gap-3">
                          <FileText strokeWidth={1.5} className="h-4 w-4 shrink-0 text-cyan-tech" />
                          <div className="truncate">
                            <div className="truncate font-tech text-xs font-semibold text-navy">
                              {attachment.name}
                            </div>
                            <div className="font-tech text-[10px] text-ink-muted uppercase">
                              {formatFileSize(attachment.size)}
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={handleRemoveFile}
                          className="inline-flex h-7 w-7 items-center justify-center border border-line text-navy hover:border-danger hover:text-danger"
                          aria-label="Remover desenho técnico anexado"
                        >
                          <X strokeWidth={1.5} className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <label
                        htmlFor={fileId}
                        className="flex cursor-pointer flex-col items-center justify-center gap-2 py-2 text-center sm:flex-row sm:justify-between sm:text-left"
                      >
                        <div className="flex items-center gap-3">
                          <Upload strokeWidth={1.5} className="h-4 w-4 text-cyan-tech" />
                          <div>
                            <div className="font-tech text-xs font-semibold text-navy uppercase">
                              SELECIONAR DESENHO OU MEMORIAL
                            </div>
                            <div className="text-[11px] text-ink-muted">
                              PDF, DWG, STEP (STP), DXF, IGS ou ZIP (até 25 MB)
                            </div>
                          </div>
                        </div>
                        <span className="border border-navy bg-white px-3 py-1.5 font-tech text-[10px] font-semibold tracking-[0.12em] text-navy uppercase">
                          PROCURAR
                        </span>
                      </label>
                    )}
                  </div>
                  {!RFQ_ENDPOINT && (
                    <p className="mt-1.5 text-[11px] text-ink-muted">
                      No portal estático, o arquivo selecionado é registrado no protocolo e deve ser
                      anexado ao confirmar o envio por e-mail ou WhatsApp.
                    </p>
                  )}
                  {fileError && (
                    <div
                      role="alert"
                      className="mt-2 flex items-center gap-1.5 text-xs font-medium text-danger"
                    >
                      <AlertTriangle strokeWidth={1.5} className="h-3.5 w-3.5 shrink-0" />
                      <span>{fileError}</span>
                    </div>
                  )}
                </div>

                {/* LGPD & Submit Bar */}
                <div className="mt-7 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
                  <div className="max-w-sm">
                    <span className="block font-tech text-[10px] font-semibold tracking-[0.12em] text-navy uppercase">
                      SIGILO TÉCNICO ASSEGURADO (NDA) · LGPD
                    </span>
                    <span className="mt-0.5 block text-[11px] leading-snug text-ink-muted">
                      Dados tratados exclusivamente para análise técnica e retorno comercial conforme nossa{" "}
                      <Link href="/privacidade" className="font-medium text-navy underline hover:text-cyan-dark">
                        Política de Privacidade (LGPD)
                      </Link>
                      .
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="group inline-flex w-full items-center justify-center gap-2.5 border border-navy bg-navy px-6 py-3.5 font-tech text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors duration-200 hover:border-cyan-tech hover:bg-navy-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-tech disabled:opacity-60 sm:w-auto"
                  >
                    <span>{submitting ? "PREPARANDO PROTOCOLO..." : "GERAR E ENVIAR COTAÇÃO"}</span>
                    <ArrowRight
                      strokeWidth={1.5}
                      className="h-4 w-4 text-cyan-tech transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
