import localFont from "next/font/local";

/**
 * Archivo, capitals + digits + punctuation only: every Archivo text on the site is uppercase.
 * Weight 700-800, width 75-100%. 25 KB.
 * While it loads, the fallback faces in globals.css ("HB Display ...") stand in. They are
 * scaled to Archivo's condensed width, so headlines wrap the same way and nothing shifts
 * when Archivo arrives.
 */
export const archivo = localFont({
  src: "./fonts/archivo-caps.woff2",
  weight: "700 800",
  style: "normal",
  variable: "--font-archivo",
  display: "swap",
  preload: true,
  declarations: [{ prop: "font-stretch", value: "75% 100%" }],
  fallback: ["HB Display Narrow", "HB Display Arial", "HB Display Roboto", "HB Display DejaVu", "sans-serif"],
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
