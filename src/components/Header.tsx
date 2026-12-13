"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import type { ActiveSectionId } from "@/lib/motion";

interface HeaderProps {
  activeSection: ActiveSectionId;
}

const NAV_ITEMS: { id: ActiveSectionId; href: string; label: string }[] = [
  { id: "quem-somos", href: "/quem-somos", label: "01. QUEM SOMOS" },
  { id: "especialidades", href: "/especialidades", label: "02. ESPECIALIDADES" },
  { id: "setores", href: "/setores", label: "03. SETORES" },
  { id: "obras", href: "/obras", label: "04. OBRAS" },
  { id: "contato", href: "/contato", label: "05. CONTATO" },
];

export function Header({ activeSection }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Fallback for browsers without native CSS animation-timeline: scroll()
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

  return (
    <>
      <div className="scroll-progress-bar" aria-hidden="true" />

      <header className="fixed top-0 right-0 left-0 z-50 border-b border-line bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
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
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative py-2 font-tech text-[11px] font-semibold tracking-[0.13em] uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-tech xl:text-xs ${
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
              className="group inline-flex items-center gap-2 border border-navy bg-navy px-4 py-2.5 font-tech text-[11px] font-semibold tracking-[0.13em] text-white uppercase transition-colors duration-200 hover:border-cyan-tech hover:bg-navy-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-tech"
            >
              <span>SOLICITAR COTAÇÃO TÉCNICA</span>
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

        {/* Mobile Technical Navigation Drawer */}
        {mobileOpen && (
          <div id="mobile-nav-drawer" className="border-t border-line bg-white lg:hidden">
            <nav className="mx-auto flex max-w-7xl flex-col divide-y divide-line px-4 py-2 sm:px-6">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center justify-between py-3.5 font-tech text-xs font-semibold tracking-[0.14em] uppercase ${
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
              <div className="py-4">
                <Link
                  href="/contato"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 border border-navy bg-navy px-4 py-3 font-tech text-xs font-semibold tracking-[0.14em] text-white uppercase hover:border-cyan-tech"
                >
                  <span>SOLICITAR COTAÇÃO TÉCNICA</span>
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
