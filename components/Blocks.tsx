import Link from "next/link";
import { href, type Locale } from "@/lib/i18n";
import type { Dict } from "@/content";
import { OfferForm } from "./OfferForm";
import { SkylineStrip } from "./Canal";

export function Check({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
      <rect width="16" height="16" rx="4" fill="currentColor" opacity="0.16" />
      <path d="M4.5 8.3l2.2 2.2 4.8-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Small square marker taken from the bar in the logo. */
export function Beacon({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`inline-block size-2 shrink-0 bg-licht ${className}`} />;
}

export function TrustList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem] text-mist ${className}`}>
      {items.map((s) => (
        <li key={s} className="flex items-center gap-2.5">
          <Beacon />
          {s}
        </li>
      ))}
    </ul>
  );
}

export function Faq({ title, items, light = false }: { title: string; items: { q: string; a: string }[]; light?: boolean }) {
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
      <h2 className="t-display t-l">{title}</h2>
      <div className={`border-t ${light ? "border-nacht/15" : "border-kade"}`}>
        {items.map((it) => (
          <details key={it.q} className={`group border-b ${light ? "border-nacht/15" : "border-kade"}`}>
            <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-6 py-4 text-lg font-semibold transition-colors hover:text-licht focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-licht">
              <span>{it.q}</span>
              <span
                aria-hidden="true"
                className={`grid size-9 shrink-0 place-items-center rounded-full ring-1 transition-transform group-open:rotate-45 ${
                  light ? "ring-nacht/20" : "ring-kade"
                }`}
              >
                <svg width="14" height="14" viewBox="0 0 14 14">
                  <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              </span>
            </summary>
            <p className={`max-w-[60ch] pb-6 pr-12 ${light ? "text-steen" : "text-mist"}`}>{it.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

/** Closing call to action with the form, repeated at the bottom of every page. */
export function CtaBand({ t, locale, id = "cta" }: { t: Dict; locale: Locale; id?: string }) {
  return (
    <section aria-labelledby={`${id}-title`} className="relative overflow-hidden border-t border-kade bg-nacht">
      <div className="wrap section grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:gap-20">
        <div>
          <h2 id={`${id}-title`} className="t-display t-l max-w-[17ch]">
            {t.cta.title}
          </h2>
          <p className="t-lede mt-6 max-w-[42ch] text-mist">{t.cta.body}</p>
          <TrustList items={t.trust} className="mt-8 max-w-xl" />
        </div>
        <OfferForm t={t} locale={locale} variant="compact" idPrefix={id} />
      </div>
      <SkylineStrip seed={11} className="block h-[clamp(5rem,9vw,9rem)] w-full" />
    </section>
  );
}

export function TextLink({ to, children, locale }: { to: Parameters<typeof href>[1]; children: React.ReactNode; locale: Locale }) {
  return (
    <Link href={href(locale, to)} className="link inline-flex items-center gap-2">
      {children}
      <span aria-hidden="true">→</span>
    </Link>
  );
}
