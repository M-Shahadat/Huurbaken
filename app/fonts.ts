import localFont from "next/font/local";

export const archivo = localFont({
  src: "./fonts/archivo-variable-latin.woff2",
  weight: "600 800",
  style: "normal",
  variable: "--font-archivo",
  display: "swap",
  preload: true,
  declarations: [{ prop: "font-stretch", value: "75% 100%" }],
  fallback: ["Arial Narrow", "Arial", "sans-serif"],
  adjustFontFallback: false,
});

export const instrument = localFont({
  src: "./fonts/instrument-sans-variable-latin.woff2",
  weight: "400 600",
  style: "normal",
  variable: "--font-instrument",
  display: "swap",
  preload: true,
  fallback: ["system-ui", "-apple-system", "Segoe UI", "Arial", "sans-serif"],
});
