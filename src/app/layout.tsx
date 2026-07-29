import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Providers } from "@/components/providers";
import { AUTHOR, AUTHOR_FULL, META_COPYRIGHT } from "@/lib/author";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Ferramentas Online Gratuitas - Gera Rápido", template: "%s | Gera Rápido" },
  description:
    "Ferramentas online gratuitas para gerar, validar, calcular, converter e formatar dados com rapidez e segurança.",
  applicationName: SITE_NAME,
  authors: [{ name: AUTHOR_FULL, url: AUTHOR.site }],
  creator: AUTHOR_FULL,
  publisher: AUTHOR_FULL,
  icons: { icon: "/favicon.ico" },
  other: {
    copyright: META_COPYRIGHT,
    author: AUTHOR_FULL,
    "rights-holder": AUTHOR_FULL,
    license: AUTHOR.license
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: SITE_NAME,
    url: SITE_URL,
    title: "Ferramentas Online Gratuitas - Gera Rápido",
    description: "Mais de 100 utilitários gratuitos, rápidos e seguros.",
    images: ["/images/og-gerarapido.webp"]
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
  themeColor: "#ffffff"
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className="overflow-x-hidden font-sans">
        <Providers>
          <Header />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
