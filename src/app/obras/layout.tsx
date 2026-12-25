import type { Metadata } from "next";

const PAGE_URL = "https://heslequer23-svg.github.io/Tecnica-Brasil---MG/obras/";

export const metadata: Metadata = {
  title: "Acervo de Obras e Histórico de Produção",
  description:
    "Mais de 4.984 toneladas de spools documentados, +1 milhão de Homens-Hora (H/H), histórico consolidado de produção 2006–2025 e galeria de campo em plantas industriais pesadas.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    url: PAGE_URL,
    title: "Obras e Acervo Técnico | Técnica Brasil - MG Industrial",
    description:
      "Histórico consolidado de fabricação, grandes contratos documentados e galeria real de obras industriais.",
  },
};

export default function ObrasLayout({ children }: { children: React.ReactNode }) {
  return children;
}
