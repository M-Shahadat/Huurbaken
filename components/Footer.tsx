import Link from "next/link";
import { Logo } from "./Logo";
import { href, type Locale, type PageKey } from "@/lib/i18n";
import type { Dict } from "@/content";

const PAGES: PageKey[] = ["home", "how", "buy", "about", "offer"];

export function Footer({ locale, t }: { locale: Locale; t: Dict }) {
  const year = 2026;
  return (
    <footer className="border-t border-quay bg-night">
      <div className="stagger wrap grid gap-12 py-16 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)] md:py-20">
        <div className="reveal max-w-sm">
          <Logo className="h-7 w-auto text-chalk" />
          <p className="t-display mt-6 text-[1.75rem] leading-none">{t.footer.tagline}</p>
          <p className="mt-3 text-mist">{t.footer.about}</p>
        </div>
        <div className="reveal">
          <h2 className="t-label text-mist">{t.footer.pages}</h2>
          <ul className="mt-4 grid gap-1">
            {PAGES.map((p) => (
              <li key={p}>
                <Link href={href(locale, p)} className="inline-flex min-h-10 items-center text-chalk/90 transition-colors hover:text-chalk hover:underline underline-offset-4">
                  {p === "home" ? t.nav.homeLink : t.nav[p]}
                </Link>
              </li>
            ))}
            <li>
              <Link href={`${href(locale, "home")}#faq`} className="inline-flex min-h-10 items-center text-chalk/90 transition-colors hover:text-chalk hover:underline underline-offset-4">
                {t.nav.faq}
              </Link>
            </li>
          </ul>
        </div>
        <div className="reveal">
          <h2 className="t-label text-mist">{t.footer.contact}</h2>
          <ul className="mt-4 grid gap-1">
            <li>
              <a href={`tel:${t.footer.phoneHref}`} className="inline-flex min-h-10 items-center font-semibold text-chalk hover:text-chalk hover:underline underline-offset-4">
                {t.footer.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${t.footer.email}`} className="inline-flex min-h-10 items-center text-chalk/90 hover:text-chalk hover:underline underline-offset-4">
                {t.footer.email}
              </a>
            </li>
            <li className="text-mist">{t.footer.hours}</li>
            <li className="text-mist">{t.footer.address}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-quay">
        <div className="wrap flex flex-col gap-2 py-6 text-sm text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} Huurbaken · {t.footer.kvk}
          </p>
          <p>{t.footer.fictional}</p>
        </div>
      </div>
    </footer>
  );
}
