import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import "./globals.css";

const SITE_URL = "https://heslequer23-svg.github.io/Tecnica-Brasil---MG";

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: {
    default: "Técnica Brasil - MG Industrial | Engenharia Pesada e Soluções Industriais",
    template: "%s | Técnica Brasil - MG Industrial",
  },
  description:
    "Técnica Brasil MG - Ltda (CNPJ 70.204.766/0001-73). Mais de 30 anos em engenharia pesada, caldeiraria, usinagem de precisão, spools, PRFV, cálculo estrutural FEA, manutenção e montagens eletromecânicas em Araxá - MG e atuação nacional.",
  keywords: [
    "Técnica Brasil MG Industrial",
    "Caldeiraria Pesada Araxá MG",
    "Fabricação de Spools Pipe Shop",
    "Usinagem de Precisão Minas Gerais",
    "Manutenção Industrial Paradas Programadas",
    "Montagens Eletromecânicas",
    "ASME Seção IX 2025",
    "ASME Seção VIII",
    "ASME B31",
    "Estruturas Metálicas e PRFV",
    "Engenharia Estrutural FEA",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: `${SITE_URL}/`,
    siteName: "Técnica Brasil - MG Industrial",
    title: "Técnica Brasil - MG Industrial | Engenharia Pesada e Soluções Industriais",
    description:
      "Mais de 30 anos em engenharia pesada, caldeiraria, usinagem, spools, manutenção industrial e montagens eletromecânicas. Matriz em Araxá - MG com atuação nacional.",
    images: [
      {
        url: `${SITE_URL}/media/fachada-industrial.jpg`,
        width: 1200,
        height: 630,
        alt: "Planta Industrial da Técnica Brasil - MG em Araxá - MG",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Técnica Brasil - MG Industrial | Engenharia Pesada",
    description:
      "Caldeiraria pesada, spools, usinagem de precisão, manutenção industrial e montagens eletromecânicas com mais de 30 anos de atuação.",
    images: [`${SITE_URL}/media/fachada-industrial.jpg`],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: `${SITE_URL}/`,
  },
};

const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#organization`,
  name: "Técnica Brasil - MG Industrial",
  legalName: "TECNICA BRASIL MG - LTDA",
  alternateName: "Técnica Brasil - Manutenção Industrial",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/media/logo-engenharia-industrial.jpg`,
  image: `${SITE_URL}/media/fachada-industrial.jpg`,
  taxID: "70.204.766/0001-73",
  email: "comercial@tecnicabrasilmg.com.br",
  telephone: "+55-12-98206-3230",
  areaServed: "BR",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Travessa Santa Cruz, 1420 — Vila Fertiza",
    addressLocality: "Araxá",
    addressRegion: "MG",
    postalCode: "38184-246",
    addressCountry: "BR",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:30",
      closes: "17:30",
    },
  ],
  department: [
    { "@type": "Organization", name: "Técnica Brasil - MG Industrial", url: `${SITE_URL}/divisoes/industrial/` },
    { "@type": "Organization", name: "Técnica Brasil - MG Manutenção", url: `${SITE_URL}/divisoes/manutencao/` },
    { "@type": "Organization", name: "Técnica Brasil - MG Mecânica", url: `${SITE_URL}/divisoes/mecanica/` },
    { "@type": "Organization", name: "Técnica Brasil - MG Elétrica", url: `${SITE_URL}/divisoes/eletrica/` },
    { "@type": "Organization", name: "Técnica Brasil - MG Automação", url: `${SITE_URL}/divisoes/automacao/` },
    { "@type": "Organization", name: "Técnica Brasil - MG Civil", url: `${SITE_URL}/divisoes/civil/` },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Montserrat:wght@700;800&family=Space+Grotesk:wght@500;600;700&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_JSON_LD) }}
        />
      </head>
      <body className="bg-white text-navy antialiased selection:bg-cyan-tech selection:text-navy overflow-x-clip">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
