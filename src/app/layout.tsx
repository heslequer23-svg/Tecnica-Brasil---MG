import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Técnica Brasil - MG Industrial | Engenharia Pesada e Soluções Industriais",
    template: "%s | Técnica Brasil - MG Industrial",
  },
  description:
    "Técnica Brasil MG - Ltda (CNPJ 70.204.766/0001-73). Mais de 30 anos em usinagem, caldeiraria pesada, manutenção industrial, montagens eletromecânicas e fabricação de spools em Araxá - MG e em todo o Brasil.",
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
      </head>
      <body className="bg-white text-navy antialiased selection:bg-cyan-tech selection:text-navy overflow-x-clip">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
