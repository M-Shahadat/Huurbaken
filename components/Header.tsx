import Link from "next/link";
import { Logo } from "./Logo";
import { href, type Locale, type PageKey } from "@/lib/i18n";
import type { Dict } from "@/content";

type NavItem = { key: string; label: string; to: string; active: boolean };

function navItems(locale: Locale, page: PageKey, t: Dict): NavItem[] {
  const pages: PageKey[] = ["home", "how", "buy", "about"];
  return [
    ...pages.map((k) => ({
      key: k,
      label: k === "home" ? t.nav.homeLink : t.nav[k as "how" | "buy" | "about"],
      to: href(locale, k),
      active: k === page,
    })),
    { key: "faq", label: t.nav.faq, to: `${href(locale, "home")}#faq`, active: false },
  ];
}

function LangSwitch({ locale, page, label }: { locale: Locale; page: PageKey; label: string }) {
  const items: { l: Locale; name: string }[] = [
    { l: "nl", name: "Nederlands" },
    { l: "en", name: "English" },
  ];
  return (
    <nav aria-label={label} className="flex rounded-full p-1 ring-1 ring-quay">
      {items.map(({ l, name }) =>
        l === locale ? (
          <span
            key={l}
            aria-current="true"
            title={name}
            className="t-label grid h-8 min-w-10 place-items-center rounded-full bg-chalk px-2.5 text-night"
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
            className="t-label grid h-8 min-w-10 place-items-center rounded-full px-2.5 text-mist transition-colors hover:text-chalk focus-visible:outline-2 focus-visible:outline-beacon"
          >
            {l.toUpperCase()}
          </Link>
        ),
      )}
    </nav>
  );
}

export function Header({ locale, page, t }: { locale: Locale; page: PageKey; t: Dict }) {
  const items = navItems(locale, page, t);
  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-3 sm:pt-4">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-chalk focus:px-4 focus:py-2 focus:text-night"
      >
        {t.nav.skip}
      </a>
      <div className="wrap">
        <div className="hdr-bar flex h-16 items-center justify-between gap-4 rounded-[1.25rem] border border-quay/80 bg-night/80 pl-4 pr-2 backdrop-blur-md sm:pl-5 lg:h-[4.5rem]">
          <Link href={href(locale, "home")} aria-label={t.nav.home} className="shrink-0 text-chalk">
            <Logo className="h-[1.375rem] w-auto sm:h-6" />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {items.map((it) => (
              <Link
                key={it.key}
                href={it.to}
                aria-current={it.active ? "page" : undefined}
                className={`group/nav relative rounded-full px-3 py-2.5 text-[0.9375rem] font-medium transition-colors hover:text-chalk xl:px-4 ${
                  it.active ? "text-chalk" : "text-mist"
                }`}
              >
                {it.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-3 -bottom-0.5 h-0.5 origin-left bg-beacon transition-transform duration-300 xl:inset-x-4 ${
                    it.active ? "scale-x-100" : "scale-x-0 group-hover/nav:scale-x-100"
                  }`}
                />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <LangSwitch locale={locale} page={page} label={t.nav.language} />
            <Link href={href(locale, "offer")} className="btn btn-primary hidden min-h-11 px-5 text-[0.9375rem] sm:inline-flex">
              {t.nav.offer}
            </Link>
            <details className="group relative lg:hidden">
              <summary
                aria-label={t.nav.menu}
                className="grid size-11 cursor-pointer place-items-center rounded-full text-chalk ring-1 ring-quay transition-colors hover:bg-tide focus-visible:outline-2 focus-visible:outline-beacon"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
                  <path className="group-open:hidden" d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.8" />
                  <path className="hidden group-open:block" d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              </summary>
              <div className="menu-panel absolute right-0 top-[calc(100%+0.75rem)] w-[min(20rem,calc(100vw-2rem))] rounded-[1.25rem] border border-quay bg-tide p-3 shadow-2xl shadow-black/40">
                <ul className="grid">
                  {items.map((it) => (
                    <li key={it.key}>
                      <Link
                        href={it.to}
                        aria-current={it.active ? "page" : undefined}
                        className="flex min-h-12 items-center justify-between rounded-xl px-4 text-base font-medium transition-colors hover:bg-quay/60 aria-[current=page]:text-beacon"
                      >
                        {it.label}
                        <span aria-hidden="true" className="arr text-mist">→</span>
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
