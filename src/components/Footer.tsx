import React from "react";
import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";

const FOOTER_LINKS = [
  { href: "/", label: "00. Início" },
  { href: "/quem-somos", label: "01. Quem Somos" },
  { href: "/especialidades", label: "02. Especialidades" },
  { href: "/setores", label: "03. Setores & Conformidade" },
  { href: "/obras", label: "04. Histórico de Obras" },
  { href: "/contato", label: "05. Contato Técnico" },
];

const DIVISIONS = ["INDUSTRIAL", "MANUTENÇÃO", "AUTOMAÇÃO", "CIVIL", "ELÉTRICA", "MECÂNICA"];

export function Footer() {
  return (
    <footer className="border-t border-white/15 bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/15 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" aria-label="Técnica Brasil - MG Industrial — Página Inicial">
              <BrandMark variant="dark" size="lg" />
            </Link>
            <p className="mt-5 max-w-md text-xs leading-relaxed text-slate-300">
              <strong className="font-semibold text-white">TÉCNICA BRASIL MG - LTDA</strong>{" "}
              (Técnica Brasil - Manutenção Industrial) — Mais de 30 anos em usinagem, caldeiraria
              pesada, manutenção industrial e montagens eletromecânicas.
            </p>
            <div className="mt-4 space-y-1 font-tech text-[11px] tracking-[0.06em] text-slate-400">
              <div>CNPJ: 70.204.766/0001-73 · SOCIEDADE EMPRESÁRIA LIMITADA</div>
              <div>TRAVESSA SANTA CRUZ, 1420 — VILA FERTIZA · ARAXÁ - MG · CEP 38.184-246</div>
              <div>COMERCIAL@TECNICABRASILMG.COM.BR · +55 (12) 98206-3230</div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="font-tech text-[11px] font-semibold tracking-[0.14em] text-cyan-tech uppercase">
              NAVEGAÇÃO TÉCNICA
            </div>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-tech text-xs tracking-[0.08em] text-slate-300 uppercase transition-colors hover:text-cyan-tech"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <div className="font-tech text-[11px] font-semibold tracking-[0.14em] text-cyan-tech uppercase">
              GRUPO TÉCNICA BRASIL - MG CORPORATIVO
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {DIVISIONS.map((div) => (
                <div
                  key={div}
                  className="border border-white/15 bg-navy-deep px-3 py-2 font-tech text-[11px] font-semibold tracking-[0.1em] text-slate-200 uppercase"
                >
                  {div}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 font-tech text-[11px] tracking-[0.1em] text-slate-400 uppercase sm:flex-row sm:items-center">
          <div>
            © {new Date().getFullYear()} TÉCNICA BRASIL MG - LTDA · CNPJ 70.204.766/0001-73. TODOS OS DIREITOS RESERVADOS.
          </div>
          <div className="flex items-center gap-4">
            <span>ARAXÁ - MG</span>
            <span className="text-cyan-tech" aria-hidden="true">
              //
            </span>
            <span>ATUAÇÃO NACIONAL</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
