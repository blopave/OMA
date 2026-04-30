import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const SITE_DESCRIPTION =
  "Asesoramiento integral inmobiliario en Buenos Aires. Liderado por Juli Cutrin. Acompañamos cada decisión con el oficio, la calma y la confianza que merece.";

export const metadata: Metadata = {
  title: {
    default: "OMA.KASAS — Asesoramiento integral inmobiliario",
    template: "%s — OMA.KASAS",
  },
  description: SITE_DESCRIPTION,
  metadataBase: new URL("https://omakasas.com.ar"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "/",
    siteName: "OMA.KASAS",
    title: "OMA.KASAS — Asesoramiento integral inmobiliario",
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "OMA.KASAS",
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-AR"
      className={`${fraunces.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bone text-ink">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-ink focus:text-bone focus:px-4 focus:py-2 focus:font-mono focus:text-caption focus:uppercase focus:tracking-[0.14em]"
        >
          Saltar al contenido
        </a>
        {children}
      </body>
    </html>
  );
}
