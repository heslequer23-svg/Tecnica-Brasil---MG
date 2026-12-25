"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ContactSection,
  normalizeSegmentParam,
  normalizeSpecialtyParam,
} from "@/components/ContactSection";

function ContatoPageInner() {
  const searchParams = useSearchParams();
  const [selectedSpecialty, setSelectedSpecialty] = useState("MOD-02 // CALDEIRARIA & INDUSTRIAL");
  const [selectedSegment, setSelectedSegment] = useState("Mineração");

  useEffect(() => {
    const validEsp = normalizeSpecialtyParam(searchParams.get("especialidade"));
    const validSeg = normalizeSegmentParam(searchParams.get("segmento"));
    if (validEsp) setSelectedSpecialty(validEsp);
    if (validSeg) setSelectedSegment(validSeg);
  }, [searchParams]);

  return (
    <ContactSection
      selectedSpecialty={selectedSpecialty}
      onChangeSpecialty={setSelectedSpecialty}
      selectedSegment={selectedSegment}
      onChangeSegment={setSelectedSegment}
    />
  );
}

export default function ContatoPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] bg-surface-tech/80 py-20 text-center font-tech text-xs uppercase tracking-[0.14em] text-ink-muted">
          CARREGANDO FORMULÁRIO TÉCNICO...
        </div>
      }
    >
      <ContatoPageInner />
    </Suspense>
  );
}
