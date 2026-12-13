import type { Metadata } from "next";
import { Inter, Montserrat, Space_Grotesk } from "next/font/google";
import { SiteShell } from "@/components/SiteShell";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Técnica Brasil - MG Industrial | Engenharia Pesada e Soluções Industriais",
    template: "%s | Técnica Brasil - MG Industrial",
  },
  description:
    "Técnica Brasil MG - Ltda (CNPJ 70.204.766/0001-73). Mais de 30 anos em usinagem, caldeiraria pesada, manutenção industrial e montagens eletromecânicas em Araxá - MG e em todo o Brasil.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${montserrat.variable} ${spaceGrotesk.variable} ${inter.variable}`}
    >
      <body className="bg-white text-navy antialiased selection:bg-cyan-tech selection:text-navy overflow-x-clip">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
