import type { Metadata } from "next";
import { Archivo, Inter, JetBrains_Mono } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const display = Archivo({
  variable: "--nf-display",
  subsets: ["latin"],
  weight: ["600", "800", "900"],
});

const body = Inter({
  variable: "--nf-body",
  subsets: ["latin"],
});

const code = JetBrains_Mono({
  variable: "--nf-code",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const viewport = { themeColor: "#0a0a0c" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Cael · @satigrafia — Design que dirige a lente, o som e o código",
  description:
    "Direção de arte, audiovisual de cinema e engenharia web em Ribeirão Preto – SP. Pôsteres, videoclipes, ensaios, identidade visual, sites, sistemas e IA para marcas, artistas e eventos.",
  openGraph: {
    title: "Cael · @satigrafia",
    description:
      "Design que dirige a lente, o som e o código. Ribeirão Preto – SP.",
    images: ["/portfolio/cael-camera.jpg"],
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${body.variable} ${code.variable} antialiased`}
    >
      <body className="grain min-h-screen font-sans">{children}</body>
    </html>
  );
}
