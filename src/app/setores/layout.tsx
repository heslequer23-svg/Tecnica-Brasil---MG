import type { Metadata } from "next";

const PAGE_URL = "https://heslequer23-svg.github.io/Tecnica-Brasil---MG/setores/";

export const metadata: Metadata = {
  title: "Setores Industriais Atendidos e Qualificações",
  description:
    "Atuação em Mineração, Siderurgia, Petroquímica, Química, Fertilizantes, Papel e Celulose, Energia e Indústria em Geral sob rigor normativo ASME, AWS, ABNT e NRs.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    url: PAGE_URL,
    title: "Setores Atendidos | Técnica Brasil - MG Industrial",
    description:
      "Engenharia pesada para plantas críticas de mineração, refino, química, fertilizantes, siderurgia e energia em todo o Brasil.",
  },
};

export default function SetoresLayout({ children }: { children: React.ReactNode }) {
  return children;
}
