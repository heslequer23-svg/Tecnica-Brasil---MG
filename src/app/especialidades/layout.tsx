import type { Metadata } from "next";

const PAGE_URL = "https://heslequer23-svg.github.io/Tecnica-Brasil---MG/especialidades/";

export const metadata: Metadata = {
  title: "Especialidades de Engenharia e Matriz de Qualidade",
  description:
    "Usinagem de precisão ±0,01 mm, caldeiraria pesada, spools, PRFV/PEAD, manutenção industrial, montagens eletromecânicas, automação, civil e matriz RQPS/EPS sob ASME Seção IX (ed. 2025).",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    url: PAGE_URL,
    title: "Especialidades Técnicas | Técnica Brasil - MG Industrial",
    description:
      "Capacidade técnica multidisciplinar nas 6 engenharias com qualificações ASME Seção IX, ABENDI/FBTS/ABRACO e Rede RBC.",
  },
};

export default function EspecialidadesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
