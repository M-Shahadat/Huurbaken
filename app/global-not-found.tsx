import type { Metadata } from "next";
import "./globals.css";
import { archivo, instrument } from "./fonts";
import { Logo } from "@/components/Logo";
import { CanalScene } from "@/components/Canal";

export const metadata: Metadata = {
  title: "404 | Huurbaken",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="nl" className={`${archivo.variable} ${instrument.variable}`}>
      <body>
        <main className="flex min-h-svh flex-col">
          <div className="wrap flex-1 pt-10">
            <a href="/nl/" aria-label="Huurbaken">
              <Logo className="h-6 w-auto" />
            </a>
            <div className="mt-20 grid gap-12 md:grid-cols-2">
              <div lang="nl">
                <p className="t-label text-licht">404</p>
                <h1 className="t-display t-l mt-4">Deze pagina bestaat niet.</h1>
                <p className="mt-4 text-mist">De link is misschien oud of verkeerd getypt.</p>
                <a href="/nl/" className="btn btn-primary mt-8">Naar de homepage</a>
              </div>
              <div lang="en">
                <p className="t-label text-mist">404</p>
                <p className="t-display t-l mt-4">This page doesn&rsquo;t exist.</p>
                <p className="mt-4 text-mist">The link may be old or mistyped.</p>
                <a href="/en/" className="btn btn-ghost mt-8">Go to the homepage</a>
              </div>
            </div>
          </div>
          <CanalScene className="mt-16 block h-[clamp(10rem,22vw,20rem)] w-full" />
        </main>
      </body>
    </html>
  );
}
