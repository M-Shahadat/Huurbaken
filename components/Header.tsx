import Link from "next/link";
import { Logo } from "./Logo";
import { href, type Locale, type PageKey } from "@/lib/i18n";
import type { Dict } from "@/content";

const NAV: PageKey[] = ["how", "buy", "about"];

function LangSwitch({ locale, page, label }: { locale: Locale; page: PageKey; label: string }) {
  const items: { l: Locale; name: string }[] = [
    { l: "nl", name: "Nederlands" },
    { l: "en", name: "English" },
  ];
  return (
    <nav aria-label={label} className="flex rounded-full p-1 ring-1 ring-kade">
      {items.map(({ l, name }) =>
        l === locale ? (
          <span
            key={l}
            aria-current="true"
            title={name}
            className="t-label grid h-8 min-w-10 place-items-center rounded-full bg-kalk px-2.5 text-nacht"
          >
            {l.toUpperCase()}
          </span>
        ) : (
          <Link
            key={l}
            href={href(l, page)}
            hrefLang={l}
            lang={l}
            title={name}
            aria-label={`${l.toUpperCase()} – ${name}`}
            prefetch={false}
            className="t-label grid h-8 min-w-10 place-items-center rounded-full px-2.5 text-mist transition-colors hover:text-kalk focus-visible:outline-2 focus-visible:outline-licht"
          >
            {l.toUpperCase()}
          </Link>
        ),
      )}
    </nav>
  );
}

export function Header({ locale, page, t }: { locale: Locale; page: PageKey; t: Dict }) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-3 sm:pt-4">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-kalk focus:px-4 focus:py-2 focus:text-nacht"
      >
        {t.nav.skip}
      </a>
      <div className="wrap">
        <div className="flex h-16 items-center justify-between gap-4 rounded-2xl border border-kade/80 bg-nacht/80 pl-4 pr-2 backdrop-blur-md sm:pl-5 lg:h-[4.5rem]">
          <Link href={href(locale, "home")} aria-label={t.nav.home} className="shrink-0 text-kalk">
            <Logo className="h-[1.375rem] w-auto sm:h-6" />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {NAV.map((k) => {
              const active = k === page;
              return (
                <Link
                  key={k}
                  href={href(locale, k)}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-full px-4 py-2.5 text-[0.9375rem] font-medium transition-colors hover:text-kalk ${
                    active ? "text-kalk" : "text-mist"
                  }`}
                >
                  {t.nav[k]}
                  {active && <span className="absolute inset-x-4 -bottom-0.5 h-0.5 bg-licht" aria-hidden="true" />}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <LangSwitch locale={locale} page={page} label={t.nav.language} />
            <Link href={href(locale, "offer")} className="btn btn-primary hidden min-h-11 px-5 text-[0.9375rem] sm:inline-flex">
              {t.nav.offer}
            </Link>
            <details className="group relative lg:hidden">
              <summary
                aria-label={t.nav.menu}
                className="grid size-11 cursor-pointer place-items-center rounded-full text-kalk ring-1 ring-kade transition-colors hover:bg-getij focus-visible:outline-2 focus-visible:outline-licht"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
                  <path className="group-open:hidden" d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.8" />
                  <path className="hidden group-open:block" d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              </summary>
              <div className="absolute right-0 top-[calc(100%+0.75rem)] w-[min(20rem,calc(100vw-2rem))] rounded-2xl border border-kade bg-getij p-3 shadow-2xl shadow-black/40">
                <ul className="grid">
                  {NAV.map((k) => (
                    <li key={k}>
                      <Link
                        href={href(locale, k)}
                        aria-current={k === page ? "page" : undefined}
                        className="flex min-h-12 items-center justify-between rounded-xl px-4 text-base font-medium hover:bg-kade/60 aria-[current=page]:text-licht"
                      >
                        {t.nav[k]}
                        <span aria-hidden="true" className="text-mist">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href={href(locale, "offer")} className="btn btn-primary mt-2 w-full">
                  {t.nav.offer}
                </Link>
              </div>
            </details>
          </div>
        </div>
      </div>
    </header>
  );
}
