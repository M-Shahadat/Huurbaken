import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { archivo, instrument } from "../fonts";
import { SITE_URL, isLocale, locales } from "@/lib/i18n";
import { NavProgress } from "@/components/NavProgress";
import { ScrollToHash } from "@/components/ScrollToHash";
import { RevealOnScroll } from "@/components/RevealOnScroll";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "Huurbaken",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#0A1520",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <html lang={locale} className={`${archivo.variable} ${instrument.variable}`}>
      <body>
        <NavProgress />
        <ScrollToHash />
        <RevealOnScroll />
        {children}
      </body>
    </html>
  );
}
