import Link from "next/link";
import { href, type Locale } from "@/lib/i18n";
import type { Dict } from "@/content";
import { OfferForm } from "./OfferForm";
import { SkylineStrip } from "./Canal";

export function Check({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
      <path d="M4.5 8.3l2.2 2.2 4.8-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Cross({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
      <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/** Small square marker taken from the bar in the logo. */
export function Beacon({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`beacon-in inline-block size-2 shrink-0 bg-beacon ${className}`} />;
}

const TRUST_ICONS = [
  // clock: offer within 48 hours
  <g key="c">
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </g>,
  // house with a person: tenants stay
  <g key="h">
    <path d="M4 11.5 12 5l8 6.5V19H4z" />
    <circle cx="12" cy="12.2" r="1.7" />
    <path d="M9 19v-1.6a3 3 0 0 1 6 0V19" />
  </g>,
  // euro, struck through: no agent fees
  <g key="e">
    <path d="M16.5 7.4A5.5 5.5 0 1 0 16.5 16.6" />
    <path d="M6 10.5h7M6 13.5h7" />
    <path d="M4.5 19.5 19.5 4.5" />
  </g>,
  // shield with check: no financing condition
  <g key="s">
    <path d="M12 3.5 19 6v5.5c0 4.2-2.9 7.3-7 9-4.1-1.7-7-4.8-7-9V6z" />
    <path d="m8.8 12.2 2.2 2.2 4.2-4.6" />
  </g>,
];

/** The four promises: icon + text, in two columns (four across when there's a lot of room). */
export function TrustList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <div className={`@container ${className}`}>
      <ul className="grid grid-cols-1 justify-start gap-x-6 gap-y-4 @lg:grid-cols-[auto_auto] @4xl:grid-cols-4">
        {items.map((s, i) => (
          <li key={s} className="flex min-w-0 items-center gap-2.5">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-tide ring-1 ring-quay">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-beacon"
              >
                {TRUST_ICONS[i % TRUST_ICONS.length]}
              </svg>
            </span>
            <span className="min-w-0 break-words text-[0.9375rem] font-medium leading-snug text-chalk/90">{s}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Faq({ title, items, light = false }: { title: string; items: { q: string; a: string }[]; light?: boolean }) {
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
      <h2 className="reveal-wipe t-display t-l">{title}</h2>
      <div className={`stagger border-t ${light ? "border-night/15" : "border-quay"}`}>
        {items.map((it) => (
          <details key={it.q} className={`reveal faq group border-b ${light ? "border-night/15" : "border-quay"}`}>
            <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-6 py-4 text-lg font-semibold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-beacon">
              <span>{it.q}</span>
              <span
                aria-hidden="true"
                className={`grid size-9 shrink-0 place-items-center rounded-full ring-1 transition-transform group-open:rotate-45 ${
                  light ? "ring-night/20" : "ring-quay"
                }`}
              >
                <svg width="14" height="14" viewBox="0 0 14 14">
                  <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              </span>
            </summary>
            <p className={`max-w-[60ch] pb-6 pr-12 ${light ? "text-stone" : "text-mist"}`}>{it.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

/** Closing call to action with the form, repeated at the bottom of every page. */
export function CtaBand({ t, locale, id = "cta" }: { t: Dict; locale: Locale; id?: string }) {
  return (
    <section aria-labelledby={`${id}-title`} className="relative overflow-hidden border-t border-quay bg-night">
      <div className="wrap section grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:gap-20">
        <div>
          <h2 id={`${id}-title`} className="reveal-wipe t-display t-l max-w-[17ch]">
            {t.cta.title}
          </h2>
          <p className="t-lede mt-6 max-w-[42ch] text-mist">{t.cta.body}</p>
          <TrustList items={t.trust} className="reveal mt-10" />
        </div>
        <div className="reveal-right">
          <OfferForm t={t} locale={locale} variant="compact" idPrefix={id} />
        </div>
      </div>
      <SkylineStrip seed={11} className="reveal-strip block h-[max(5rem,6.25vw)] w-full" />
    </section>
  );
}

export function TextLink({ to, children, locale }: { to: Parameters<typeof href>[1]; children: React.ReactNode; locale: Locale }) {
  return (
    <Link href={href(locale, to)} className="link inline-flex items-center gap-2">
      {children}
      <span aria-hidden="true" className="arr">→</span>
    </Link>
  );
}
