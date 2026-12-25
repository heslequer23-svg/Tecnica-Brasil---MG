import React from "react";
import Link from "next/link";
import { ArrowLeft, Compass, FileText } from "lucide-react";

export default function NotFound() {
  return (
    <div className="bg-transparent py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="border border-line bg-white/95 p-8 sm:p-10">
          <div className="flex items-center gap-2 text-cyan-dark">
            <Compass strokeWidth={1.5} className="h-4 w-4 text-cyan-tech" aria-hidden="true" />
            <span className="font-tech text-xs font-semibold tracking-[0.14em] uppercase">
              Erro 404 · Rota não localizada
            </span>
          </div>

          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.02em] text-navy uppercase sm:text-4xl">
            Página não encontrada no portal técnico
          </h1>

          <div className="my-5 h-[2px] w-16 bg-cyan-tech" aria-hidden="true" />

          <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
            O endereço solicitado não existe ou foi movido dentro da estrutura institucional da{" "}
            <strong className="font-semibold text-navy">Técnica Brasil - MG Industrial</strong>.
            Utilize os atalhos abaixo para retornar às divisões de engenharia ou solicitar cotação.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 border border-navy bg-navy px-6 py-3 font-tech text-xs font-semibold tracking-[0.1em] text-white uppercase transition-colors hover:border-cyan-tech hover:bg-navy-muted"
            >
              <ArrowLeft strokeWidth={1.5} className="h-4 w-4 text-cyan-tech" aria-hidden="true" />
              <span>Voltar ao Início</span>
            </Link>

            <Link
              href="/contato"
              className="inline-flex items-center gap-2 border border-line bg-white px-5 py-3 font-tech text-xs font-semibold tracking-[0.1em] text-navy uppercase transition-colors hover:border-navy"
            >
              <FileText strokeWidth={1.5} className="h-4 w-4 text-cyan-tech" aria-hidden="true" />
              <span>Solicitar Cotação Técnica</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
