import type { Metadata } from "next";

const PAGE_URL = "https://heslequer23-svg.github.io/Tecnica-Brasil---MG/contato/";

export const metadata: Metadata = {
  title: "Contato Comercial e Solicitação de Cotação Técnica (RFQ)",
  description:
    "Envie seu escopo técnico, desenhos CAD/PDF ou solicitação de proposta B2B diretamente à engenharia da Técnica Brasil - MG Industrial em Araxá - MG.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    url: PAGE_URL,
    title: "Cotação Técnica B2B | Técnica Brasil - MG Industrial",
    description:
      "Canal direto de engenharia para cotações nas 6 divisões industriais com sigilo técnico (NDA).",
  },
};

export default function ContatoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
