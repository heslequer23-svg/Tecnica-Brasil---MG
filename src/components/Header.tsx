"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { DIVISIONS } from "@/data/divisions";
import type { ActiveSectionId } from "@/lib/motion";

interface HeaderProps {
  activeSection: ActiveSectionId;
}

const NAV_LINKS: { id: ActiveSectionId; href: string; label: string }[] = [
  { id: "quem-somos", href: "/quem-somos", label: "Quem Somos" },
  { id: "especialidades", href: "/especialidades", label: "Especialidades" },
  { id: "setores", href: "/setores", label: "Setores" },
  { id: "obras", href: "/obras", label: "Obras" },
  { id: "contato", href: "/contato", label: "Contato" },
];

export function Header({ activeSection }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [divisionsOpen, setDivisionsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (CSS.supports("animation-timeline", "scroll()")) return;

    const updateFallbackProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(Math.max(window.scrollY / scrollable, 0), 1) : 0;
      document.documentElement.style.setProperty("--scroll-progress", ratio.toFixed(4));
    };

    updateFallbackProgress();
    window.addEventListener("scroll", updateFallbackProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateFallbackProgress);
  }, []);

  useEffect(() => {
    const onOutsideClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDivisionsOpen(false);
      }
    };
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDivisionsOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutsideClick);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("mousedown", onOutsideClick);
      document.removeEventListener("keydown", onEscape);
    };
  }, []);

  return (
    <>
      <div className="scroll-progress-bar" aria-hidden="true" />

      <header className="fixed top-0 right-0 left-0 z-50 border-b border-line bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            onClick={() => {
              setMobileOpen(false);
              setDivisionsOpen(false);
            }}
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-tech"
            aria-label="Técnica Brasil - MG Industrial — Página Inicial"
          >
            <BrandMark variant="light" size="sm" />
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-6 lg:flex xl:gap-7"
            aria-label="Navegação principal"
          >
            <Link
              href="/quem-somos"
              aria-current={activeSection === "quem-somos" ? "page" : undefined}
              className={`relative py-2 font-tech text-xs font-semibold tracking-[0.06em] uppercase transition-colors ${
                activeSection === "quem-somos"
                  ? "text-navy"
                  : "text-ink-muted hover:text-navy"
              }`}
            >
              Quem Somos
              <span
                className={`absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-cyan-tech transition-transform duration-200 ${
                  activeSection === "quem-somos" ? "scale-x-100" : "scale-x-0"
                }`}
                aria-hidden="true"
              />
            </Link>

            {/* Engineering Fronts Dropdown */}
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setDivisionsOpen((prev) => !prev)}
                aria-expanded={divisionsOpen}
                aria-haspopup="menu"
                className={`relative inline-flex items-center gap-1.5 py-2 font-tech text-xs font-semibold tracking-[0.06em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-tech ${
                  activeSection === "divisoes"
                    ? "text-navy"
                    : "text-ink-muted hover:text-navy"
                }`}
              >
                <span>Divisões</span>
                <ChevronDown
                  strokeWidth={1.5}
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    divisionsOpen ? "rotate-180 text-cyan-tech" : ""
                  }`}
                />
                <span
                  className={`absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-cyan-tech transition-transform duration-200 ${
                    activeSection === "divisoes" ? "scale-x-100" : "scale-x-0"
                  }`}
                  aria-hidden="true"
                />
              </button>

              {divisionsOpen && (
                <div
                  role="menu"
                  className="absolute top-full left-0 mt-3 w-80 border border-line bg-white shadow-lg"
                >
                  <div className="border-b border-line bg-surface-tech px-4 py-2.5 font-tech text-[10px] font-semibold tracking-[0.12em] text-ink-muted uppercase">
                    Grupo Técnica Brasil - MG · 6 Unidades
                  </div>
                  <div className="divide-y divide-line">
                    {DIVISIONS.map((div) => (
                      <Link
                        key={div.slug}
                        role="menuitem"
                        href={`/divisoes/${div.slug}`}
                        onClick={() => setDivisionsOpen(false)}
                        className="group flex items-center justify-between px-4 py-3 transition-colors hover:bg-surface-tech"
                      >
                        <div>
                          <div className="font-tech text-xs font-semibold text-navy uppercase group-hover:text-cyan-dark">
                            {div.shortName}
                          </div>
                          <div className="mt-0.5 line-clamp-1 text-[11px] text-ink-muted">
                            {div.tagline}
                          </div>
                        </div>
                        <ArrowUpRight
                          strokeWidth={1.5}
                          className="ml-3 h-3.5 w-3.5 shrink-0 text-ink-muted group-hover:text-cyan-tech"
                        />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {NAV_LINKS.slice(1).map((item) => {
              const isActive = activeSection === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative py-2 font-tech text-xs font-semibold tracking-[0.06em] uppercase transition-colors ${
                    isActive ? "text-navy" : "text-ink-muted hover:text-navy"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-cyan-tech transition-transform duration-200 ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </nav>

          {/* Desktop Action Button */}
          <div className="hidden lg:block">
            <Link
              href="/contato"
              className="group inline-flex items-center gap-2 border border-navy bg-navy px-4 py-2.5 font-tech text-[11px] font-semibold tracking-[0.1em] text-white uppercase transition-colors duration-200 hover:border-cyan-tech hover:bg-navy-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-tech"
            >
              <span>Solicitar Cotação</span>
              <ArrowUpRight
                strokeWidth={1.5}
                className="h-3.5 w-3.5 text-cyan-tech transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center border border-line bg-white text-navy focus-visible:outline-2 focus-visible:outline-cyan-tech lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
          >
            {mobileOpen ? (
              <X strokeWidth={1.5} className="h-5 w-5" />
            ) : (
              <Menu strokeWidth={1.5} className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            className="max-h-[82vh] overflow-y-auto border-t border-line bg-white lg:hidden"
          >
            <nav className="mx-auto flex max-w-7xl flex-col divide-y divide-line px-4 py-2 sm:px-6">
              {NAV_LINKS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center justify-between py-3.5 font-tech text-xs font-semibold tracking-[0.08em] uppercase ${
                      isActive ? "text-navy" : "text-ink-muted"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      className={`h-1.5 w-1.5 ${isActive ? "bg-cyan-tech" : "bg-line"}`}
                      aria-hidden="true"
                    />
                  </Link>
                );
              })}

              {/* 6 Engineering Fronts directly accessible on Mobile */}
              <div className="py-3.5">
                <div className="mb-2.5 font-tech text-[10px] font-semibold tracking-[0.12em] text-cyan-dark uppercase">
                  Divisões de Engenharia
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {DIVISIONS.map((div) => (
                    <Link
                      key={div.slug}
                      href={`/divisoes/${div.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="border border-line bg-surface-tech px-3 py-2 font-tech text-xs font-semibold text-navy uppercase hover:border-cyan-tech"
                    >
                      {div.shortName}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="py-4">
                <Link
                  href="/contato"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 border border-navy bg-navy px-4 py-3 font-tech text-xs font-semibold tracking-[0.1em] text-white uppercase hover:border-cyan-tech"
                >
                  <span>Solicitar Cotação Técnica</span>
                  <ArrowUpRight strokeWidth={1.5} className="h-4 w-4 text-cyan-tech" />
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
