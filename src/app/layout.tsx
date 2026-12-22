import type { Metadata } from "next";
import { Sora, DM_Sans } from "next/font/google";
import "./globals.css";
import { Footer } from "../components/organisms/Footer";
import { SITE_URL } from "@/data/site";

// Títulos: Sora, peso 600 (semibold)
const sora = Sora({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-sora",
  display: "swap",
});

// Corpo / legendas: DM Sans. Carregamos alguns pesos extras (500/600/700)
// porque botões, badges e links continuam usando negrito para dar destaque
// de UI — só o corpo de texto e as legendas ficam fixos em 400.
const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Pulnet Tecnologia | Gestão de TI, Segurança, Backup e Nuvem para Empresas",
  description:
    "Gestão de TI, segurança, backup, nuvem, Microsoft 365, Google Workspace, redes e licenciamento para empresas, com um único parceiro em São Paulo.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Pulnet Tecnologia",
    url: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${sora.variable} ${dmSans.variable}`} data-scroll-behavior="smooth">
      <body className="antialiased flex flex-col min-h-screen font-sans">
        <div className="flex-grow">
          {children}
        </div>

        {/* Footer sendo renderizado globalmente no fim da página */}
        <Footer />
      </body>
    </html>
  );
}
