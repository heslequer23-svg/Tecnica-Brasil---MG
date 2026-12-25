import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Check, ChevronRight, Layers, ShieldCheck } from "lucide-react";
import { DIVISIONS, PRFV_CATALOG_PRODUCTS, getDivisionBySlug } from "@/data/divisions";
import { assetPath } from "@/lib/assets";

const SITE_URL = "https://heslequer23-svg.github.io/Tecnica-Brasil---MG";

export function generateStaticParams() {
  return DIVISIONS.map((div) => ({ slug: div.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const division = getDivisionBySlug(slug);
  if (!division) {
    return { title: "Divisão não encontrada" };
  }
  const pageUrl = `${SITE_URL}/divisoes/${division.slug}/`;
  return {
    title: division.name,
    description: `${division.name}: ${division.tagline}. ${division.summary}`,
    alternates: { canonical: pageUrl },
    openGraph: {
      url: pageUrl,
      title: `${division.name} | Técnica Brasil - MG Industrial`,
      description: `${division.tagline}. ${division.summary}`,
    },
  };
}

export default async function DivisionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const division = getDivisionBySlug(slug);

  if (!division) {
    notFound();
  }

  const otherDivisions = DIVISIONS.filter((d) => d.slug !== division.slug);
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Grupo Técnica Brasil - MG", item: `${SITE_URL}/quem-somos/` },
      { "@type": "ListItem", position: 3, name: division.name, item: `${SITE_URL}/divisoes/${division.slug}/` },
    ],
  };

  return (
    <div className="bg-transparent">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {/* Division Editorial Hero */}
      <section className="border-b border-line py-12 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Clean Breadcrumb */}
          <nav
            aria-label="Navegação estrutural"
            className="mb-8 flex flex-wrap items-center gap-2 text-xs text-ink-muted"
          >
            <Link href="/" className="hover:text-navy">
              Início
            </Link>
            <ChevronRight strokeWidth={1.5} className="h-3.5 w-3.5" aria-hidden="true" />
            <Link href="/quem-somos" className="hover:text-navy">
              Grupo Técnica Brasil - MG
            </Link>
            <ChevronRight strokeWidth={1.5} className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-medium text-navy">{division.shortName}</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Authoritative Copy */}
            <div className="lg:col-span-6">
              <span className="font-tech text-xs font-semibold tracking-[0.14em] text-cyan-dark uppercase">
                Unidade de Engenharia · Grupo Técnica Brasil - MG
              </span>

              <h1 className="mt-3 font-display text-3xl font-extrabold leading-[1.1] tracking-[-0.02em] text-navy uppercase sm:text-4xl">
                {division.name}
              </h1>

              <div className="my-5 h-[2px] w-16 bg-cyan-tech" aria-hidden="true" />

              <p className="text-base font-medium leading-relaxed text-navy">
                {division.tagline}.
              </p>

              <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                {division.summary}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href={`/contato?especialidade=${encodeURIComponent(division.quoteValue)}`}
                  className="group inline-flex items-center gap-2.5 border border-navy bg-navy px-6 py-3.5 font-tech text-xs font-semibold tracking-[0.1em] text-white uppercase transition-colors hover:border-cyan-tech hover:bg-navy-muted"
                >
                  <span>Solicitar cotação nesta unidade</span>
                  <ArrowRight
                    strokeWidth={1.5}
                    className="h-4 w-4 text-cyan-tech transition-transform group-hover:translate-x-0.5"
                  />
                </Link>

                <Link
                  href="/obras"
                  className="inline-flex items-center gap-2 border border-line bg-white/95 px-5 py-3.5 font-tech text-xs font-semibold tracking-[0.1em] text-navy uppercase transition-colors hover:border-navy"
                >
                  <span>Ver histórico de obras</span>
                </Link>
              </div>
            </div>

            {/* Right: Authentic Field Photo + Key Metric */}
            <div className="lg:col-span-6">
              <div className="border border-line bg-white">
                <div
                  className={`aspect-[16/10] w-full overflow-hidden ${
                    division.heroImageFit === "contain" ? "bg-surface-tech p-2" : "bg-navy-deep"
                  }`}
                >
                  <img
                    src={assetPath(division.heroImage)}
                    alt={division.heroImageAlt}
                    className={
                      division.heroImageFit === "contain"
                        ? "h-full w-full object-contain"
                        : `h-full w-full object-cover ${
                            division.heroImagePosition === "top" ? "object-top" : "object-center"
                          }`
                    }
                  />
                </div>

                <div className="grid grid-cols-1 divide-y divide-line border-t border-line bg-white sm:grid-cols-12 sm:divide-x sm:divide-y-0">
                  <div className="p-5 sm:col-span-7">
                    <div className="font-display text-2xl font-extrabold text-navy">
                      {division.featuredMetric.value}
                    </div>
                    <div className="mt-1 text-xs text-ink-muted">
                      {division.featuredMetric.label}
                    </div>
                  </div>
                  <div className="flex items-center justify-center bg-surface-tech p-4 sm:col-span-5">
                    {division.officialLogo ? (
                      <img
                        src={assetPath(division.officialLogo)}
                        alt={`Identidade oficial ${division.name}`}
                        className="max-h-14 w-auto object-contain"
                      />
                    ) : (
                      <div className="text-center">
                        <div className="font-tech text-[10px] font-semibold tracking-[0.14em] text-cyan-dark uppercase">
                          Grupo Técnica Brasil - MG
                        </div>
                        <div className="mt-0.5 font-display text-sm font-extrabold text-navy uppercase">
                          {division.shortName}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services & Technical Scope */}
      <section className="border-b border-line bg-surface-tech/75 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="font-tech text-xs font-semibold tracking-[0.14em] text-cyan-dark uppercase">
              Escopo de Atuação
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.02em] text-navy uppercase sm:text-3xl">
              Serviços executados pela unidade {division.shortName}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {division.services.map((srv) => (
              <div
                key={srv.title}
                className="border border-line bg-white/95 p-7 transition-colors hover:border-navy/40"
              >
                <div className="h-[2px] w-8 bg-cyan-tech" aria-hidden="true" />
                <h3 className="mt-4 font-display text-base font-extrabold tracking-tight text-navy uppercase">
                  {srv.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{srv.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Standards, Deliverables & CNAEs */}
      <section className="border-b border-line py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Deliverables */}
            <div className="border border-line bg-white/95 p-7 lg:col-span-6">
              <span className="font-tech text-xs font-semibold tracking-[0.14em] text-cyan-dark uppercase">
                Diferenciais Operacionais
              </span>
              <h2 className="mt-2 font-display text-xl font-extrabold text-navy uppercase">
                Entregas com responsabilidade técnica
              </h2>
              <ul className="mt-6 space-y-4">
                {division.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-ink-muted">
                    <Check
                      strokeWidth={1.5}
                      className="mt-0.5 h-4 w-4 shrink-0 text-cyan-tech"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Standards & CNAE */}
            <div className="border border-line bg-white/95 p-7 lg:col-span-6">
              <span className="font-tech text-xs font-semibold tracking-[0.14em] text-cyan-dark uppercase">
                Conformidade &amp; Registro RFB
              </span>
              <h2 className="mt-2 font-display text-xl font-extrabold text-navy uppercase">
                Normas técnicas e enquadramento
              </h2>

              <div className="mt-5 flex flex-wrap gap-2">
                {division.standards.map((std) => (
                  <span
                    key={std}
                    className="border border-navy/20 bg-surface-tech px-3 py-1.5 font-tech text-xs font-semibold text-navy"
                  >
                    {std}
                  </span>
                ))}
              </div>

              <div className="mt-6 border-t border-line pt-5">
                <div className="font-tech text-[11px] font-semibold tracking-[0.1em] text-ink-muted uppercase">
                  CNAEs vinculados (CNPJ 70.204.766/0001-73)
                </div>
                <ul className="mt-3 space-y-2 text-xs text-ink-muted">
                  {division.cnaes.map((cnae) => (
                    <li key={cnae}>{cnae}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Division Field & Technical Execution Gallery */}
      {division.fieldGallery && division.fieldGallery.length > 0 && (
        <section className="border-b border-line bg-white/90 py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="font-tech text-xs font-semibold tracking-[0.14em] text-cyan-dark uppercase">
                Execução em Oficina e Campo
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.02em] text-navy uppercase sm:text-3xl">
                Registros técnicos da unidade {division.shortName}
              </h2>
            </div>

            <div
              className={`mt-10 grid grid-cols-1 gap-6 ${
                division.fieldGallery.length >= 3
                  ? "md:grid-cols-2 lg:grid-cols-3"
                  : division.fieldGallery.length === 2
                    ? "md:grid-cols-2"
                    : "max-w-3xl"
              }`}
            >
              {division.fieldGallery.map((item) => (
                <article
                  key={item.title}
                  className="flex flex-col border border-line bg-white"
                >
                  <div
                    className={`w-full overflow-hidden border-b border-line bg-navy-deep ${
                      division.fieldGallery && division.fieldGallery.length === 2
                        ? "h-[360px] sm:h-[380px]"
                        : item.orientation === "portrait"
                          ? "h-[360px] sm:h-[400px]"
                          : "aspect-[4/3]"
                    }`}
                  >
                    <img
                      src={assetPath(item.image)}
                      alt={item.alt}
                      className={
                        item.orientation === "portrait"
                          ? "h-full w-full object-contain"
                          : "h-full w-full object-cover"
                      }
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-base font-extrabold text-navy uppercase">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
                      {item.caption}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* PRFV Technical Product Catalog — Line GI-38-38 (Industrial Division) */}
      {division.slug === "industrial" && (
        <section id="catalogo-prfv" className="border-b border-line bg-white/95 py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 text-cyan-dark">
                  <Layers strokeWidth={1.5} className="h-4 w-4 text-cyan-tech" aria-hidden="true" />
                  <span className="font-tech text-xs font-semibold tracking-[0.14em] uppercase">
                    Catálogo Técnico de Compósitos · PRFV (Fibra de Vidro)
                  </span>
                </div>
                <h2 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.02em] text-navy uppercase sm:text-3xl">
                  Linha de produtos em PRFV — Modelo GI-38-38
                </h2>
              </div>

              <Link
                href={`/contato?especialidade=${encodeURIComponent(division.quoteValue)}`}
                className="inline-flex shrink-0 items-center gap-2 border border-navy bg-navy px-5 py-3 font-tech text-xs font-semibold tracking-[0.1em] text-white uppercase transition-colors hover:border-cyan-tech hover:bg-navy-muted"
              >
                <span>Solicitar Cotação — Linha GI-38-38</span>
                <ArrowRight strokeWidth={1.5} className="h-4 w-4 text-cyan-tech" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
              {PRFV_CATALOG_PRODUCTS.map((product) => (
                <article
                  key={product.code}
                  className="flex flex-col justify-between border border-line bg-white"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-line bg-surface-tech px-5 py-3">
                      <span className="font-tech text-[11px] font-semibold tracking-[0.12em] text-cyan-dark uppercase">
                        {product.code}
                      </span>
                      <span className="font-tech text-[11px] font-semibold text-navy uppercase">
                        Malha {product.mesh} · {product.thickness}
                      </span>
                    </div>

                    <div className="aspect-[4/3] w-full border-b border-line bg-white p-4">
                      <img
                        src={assetPath(product.image)}
                        alt={product.alt}
                        className="h-full w-full object-contain"
                      />
                    </div>

                    <div className="p-6">
                      <h3 className="font-display text-lg font-extrabold text-navy uppercase">
                        {product.name}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-cyan-dark">{product.subtitle}</p>

                      <dl className="mt-5 divide-y divide-line border-t border-b border-line text-xs">
                        <div className="grid grid-cols-12 gap-2 py-2.5">
                          <dt className="col-span-4 font-tech font-semibold text-ink-muted uppercase">
                            Dimensões
                          </dt>
                          <dd className="col-span-8 font-medium text-navy">{product.dimensions}</dd>
                        </div>
                        <div className="grid grid-cols-12 gap-2 py-2.5">
                          <dt className="col-span-4 font-tech font-semibold text-ink-muted uppercase">
                            Espessura / Malha
                          </dt>
                          <dd className="col-span-8 font-medium text-navy">
                            {product.thickness} · Malha {product.mesh}
                          </dd>
                        </div>
                        <div className="grid grid-cols-12 gap-2 py-2.5">
                          <dt className="col-span-4 font-tech font-semibold text-ink-muted uppercase">
                            Acabamento
                          </dt>
                          <dd className="col-span-8 text-ink-muted">{product.finish}</dd>
                        </div>
                        <div className="grid grid-cols-12 gap-2 py-2.5">
                          <dt className="col-span-4 font-tech font-semibold text-ink-muted uppercase">
                            Aplicação
                          </dt>
                          <dd className="col-span-8 text-ink-muted">{product.application}</dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Compact Quality Matrix Cross-Link for Industrial Division (Single Source of Truth in /setores) */}
      {division.slug === "industrial" && (
        <section className="border-b border-line bg-surface-tech/75 py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 border border-line border-l-2 border-l-cyan-tech bg-white p-6 lg:flex-row lg:items-center lg:p-8">
              <div>
                <div className="flex items-center gap-2 text-cyan-dark">
                  <ShieldCheck strokeWidth={1.5} className="h-4 w-4 text-cyan-tech" aria-hidden="true" />
                  <span className="font-tech text-xs font-semibold tracking-[0.14em] uppercase">
                    Qualidade, Soldagem, Bunker Próprio &amp; Metrologia RBC
                  </span>
                </div>
                <h2 className="mt-2 font-display text-xl font-extrabold text-navy uppercase">
                  Matriz completa de qualificações técnicas
                </h2>
                <div className="mt-3 flex flex-wrap gap-2 font-tech text-[11px] font-semibold text-navy">
                  <span className="border border-line bg-surface-tech px-2.5 py-1">
                    9 faixas RQPS / EPS (ASME IX 2025)
                  </span>
                  <span className="border border-line bg-surface-tech px-2.5 py-1">
                    12 perfis ABENDI / FBTS / ABRACO
                  </span>
                  <span className="border border-line bg-surface-tech px-2.5 py-1">
                    Bunker Próprio de Gamagrafia / Radiografia
                  </span>
                  <span className="border border-line bg-surface-tech px-2.5 py-1">
                    Instrumentação Calibrada Rede RBC
                  </span>
                </div>
              </div>

              <Link
                href="/setores#matriz-qualidade"
                className="inline-flex shrink-0 items-center gap-2 border border-navy bg-navy px-5 py-3 font-tech text-xs font-semibold tracking-[0.1em] text-white uppercase transition-colors hover:border-cyan-tech hover:bg-navy-muted"
              >
                <span>Ver Matriz Completa</span>
                <ArrowRight strokeWidth={1.5} className="h-4 w-4 text-cyan-tech" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Sibling Divisions Navigation */}
      <section className="bg-surface-tech/80 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="font-tech text-xs font-semibold tracking-[0.14em] text-cyan-dark uppercase">
                Ecossistema Integrado
              </span>
              <h2 className="mt-1.5 font-display text-xl font-extrabold text-navy uppercase">
                Outras unidades do Grupo Técnica Brasil - MG
              </h2>
            </div>
            <Link
              href="/contato"
              className="font-tech text-xs font-semibold text-navy uppercase hover:text-cyan-dark"
            >
              Precisa de um projeto integrado? Fale conosco
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {otherDivisions.map((other) => (
              <Link
                key={other.slug}
                href={`/divisoes/${other.slug}`}
                className="group flex flex-col justify-between border border-line bg-white/95 p-5 transition-colors hover:border-navy"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-extrabold text-navy uppercase group-hover:text-cyan-dark">
                      {other.shortName}
                    </span>
                    <ArrowUpRight
                      strokeWidth={1.5}
                      className="h-4 w-4 text-ink-muted group-hover:text-cyan-tech"
                    />
                  </div>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink-muted">
                    {other.tagline}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
