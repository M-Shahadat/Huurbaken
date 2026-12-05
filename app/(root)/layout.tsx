import "../globals.css";
import { archivo, instrument } from "../fonts";

export const metadata = {
  title: "Huurbaken",
  robots: { index: false },
  icons: { icon: [{ url: "/favicon.ico" }, { url: "/favicon.svg", type: "image/svg+xml" }] },
};

export default function RootRedirectLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" className={`${archivo.variable} ${instrument.variable}`}>
      <head>
        <meta httpEquiv="refresh" content="0; url=/nl/" />
        <link rel="canonical" href="/nl/" />
      </head>
      <body>{children}</body>
    </html>
  );
}
