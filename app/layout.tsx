import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-outfit",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lilith Estética Personalizada — Remodelação Corporal e Estética Avançada | São Paulo",
  description:
    "Clínica especialista em remodelação corporal e estética avançada em São Paulo. Criolipólise, harmonização de glúteos, botox e procedimentos faciais com protocolos personalizados.",
  keywords: "criolipólise, estética, remodelação corporal, botox, preenchimento labial, harmonização de glúteos, São Paulo",
  openGraph: {
    title: "Lilith Estética Personalizada",
    description: "Protocolos personalizados para redução de gordura, harmonização corporal e rejuvenescimento facial em São Paulo.",
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#3d1826",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className={`${outfit.variable} ${cormorant.variable}`}>{children}</body>
    </html>
  );
}
