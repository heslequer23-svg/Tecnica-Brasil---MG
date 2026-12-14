"use client";

import React from "react";
import { GearProvider, useGear } from "@/components/GearContext";
import { BackgroundGearWatermark } from "@/components/BackgroundGearWatermark";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { TechnicalChatWidget } from "@/components/TechnicalChatWidget";

function ShellInner({ children }: { children: React.ReactNode }) {
  const { activeRouteId, darkSurface } = useGear();

  return (
    <div
      className={`relative flex min-h-screen flex-col ${
        darkSurface ? "text-white" : "text-navy"
      }`}
    >
      {/* Single persistent 3D Gear Background Watermark across all pages */}
      <BackgroundGearWatermark />

      {/* Fixed Multi-Page Navigation Header */}
      <Header activeSection={activeRouteId} />

      {/* Route Page Content */}
      <main className="relative z-10 flex-1 pt-18">{children}</main>

      {/* Shared Institutional Footer */}
      <div className="relative z-10">
        <Footer />
      </div>

      {/* Persistent Technical Triage Chat (CAD Style, LGPD Safe) */}
      <TechnicalChatWidget />
    </div>
  );
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <GearProvider>
      <ShellInner>{children}</ShellInner>
    </GearProvider>
  );
}
