import type { Metadata } from "next";

const PAGE_URL = "https://heslequer23-svg.github.io/Tecnica-Brasil---MG/quem-somos/";

export const metadata: Metadata = {
  title: "Quem Somos e Estrutura do Grupo",
  description:
    "Conheça a Técnica Brasil MG - Ltda (CNPJ 70.204.766/0001-73), sede industrial em Araxá - MG, mais de 30 anos de atuação nacional e as 6 unidades especializadas de engenharia.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    url: PAGE_URL,
    title: "Quem Somos | Técnica Brasil - MG Industrial",
    description:
      "Mais de 30 anos de engenharia pesada em Araxá - MG com atuação nacional em 6 divisões integradas.",
  },
};

export default function QuemSomosLayout({ children }: { children: React.ReactNode }) {
  return children;
}
