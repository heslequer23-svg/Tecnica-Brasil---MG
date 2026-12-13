import React from "react";
import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import { DIVISIONS } from "@/data/divisions";

const FOOTER_LINKS = [
  { href: "/", label: "Início" },
  { href: "/quem-somos", label: "Quem Somos" },
  { href: "/especialidades", label: "Especialidades" },
  { href: "/setores", label: "Setores & Conformidade" },
  { href: "/obras", label: "Histórico de Obras" },
  { href: "/contato", label: "Contato Técnico" },
];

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
              (Técnica Brasil - Manutenção Industrial) — Mais de 30 anos em engenharia pesada,
              fabricação de spools, caldeiraria, usinagem, manutenção e montagens industriais.
            </p>
            <div className="mt-4 space-y-1 text-xs text-slate-400">
              <div>CNPJ 70.204.766/0001-73 · Sociedade Empresária Limitada</div>
              <div>Travessa Santa Cruz, 1420 — Vila Fertiza · Araxá - MG · CEP 38.184-246</div>
              <div className="pt-1 text-slate-300">
                <a href="mailto:comercial@tecnicabrasilmg.com.br" className="hover:text-cyan-tech">
                  comercial@tecnicabrasilmg.com.br
                </a>
                {" · "}
                <a href="tel:+5512982063230" className="hover:text-cyan-tech">
                  +55 (12) 98206-3230
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="font-tech text-xs font-semibold tracking-[0.12em] text-cyan-tech uppercase">
              Institucional
            </div>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs text-slate-300 transition-colors hover:text-cyan-tech"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <div className="font-tech text-xs font-semibold tracking-[0.12em] text-cyan-tech uppercase">
              Unidades do Grupo Técnica Brasil - MG
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {DIVISIONS.map((div) => (
                <Link
                  key={div.slug}
                  href={`/divisoes/${div.slug}`}
                  className="border border-white/15 bg-navy-deep px-3 py-2.5 font-tech text-xs font-semibold tracking-[0.06em] text-slate-200 uppercase transition-colors hover:border-cyan-tech hover:text-white"
                >
                  {div.shortName}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-slate-400 sm:flex-row sm:items-center">
          <div>
            © {new Date().getFullYear()} Técnica Brasil MG - Ltda · CNPJ 70.204.766/0001-73. Todos os direitos reservados.
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <Link href="/privacidade" className="transition-colors hover:text-cyan-tech">
              Política de Privacidade (LGPD)
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/termos" className="transition-colors hover:text-cyan-tech">
              Termos de Uso
            </Link>
            <span aria-hidden="true">·</span>
            <span>Araxá - MG · Atuação Nacional</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
