import { getDict } from "@/content";
import type { Locale } from "@/lib/i18n";
import { PageHero } from "../PageHero";
import { TypeArt } from "../Canal";
import { CtaBand } from "../Blocks";

export function BuyPage({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const p = t.buy;
  return (
    <>
      <PageHero label={p.label} title={p.title} sub={p.sub} t={t} locale={locale} seed={9} />

      <section aria-label={p.label} className="on-light bg-chalk text-night">
        <div className="wrap section">
          <ul className="stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {p.types.map((ty) => (
              <li key={ty.key} className="reveal lift flex flex-col overflow-hidden rounded-[1.25rem] bg-white ring-1 ring-night/10">
                <div className="bg-night px-6 pt-8">
                  <TypeArt type={ty.key} className="mx-auto block h-auto w-full max-w-[17rem]" />
                </div>
                <div className="p-6 sm:p-7">
                  <h2 className="t-display t-m">{ty.title}</h2>
                  <p className="mt-3 text-stone">{ty.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="reasons-title">
        <div className="wrap section">
          <h2 id="reasons-title" className="reveal-wipe t-display t-l max-w-[18ch]">
            {p.reasons.title}
          </h2>
          <ul className="stagger mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {p.reasons.items.map((r, i) => (
              <li key={r.title} className="reveal border-t border-quay pt-6">
                <span className="t-label text-beacon">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="t-display t-m mt-3">{r.title}</h3>
                <p className="mt-3 text-mist">{r.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="where-title" className="on-light bg-chalk text-night">
        <div className="wrap section grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:gap-16">
          <div className="reveal-left">
            <h2 id="where-title" className="t-display t-l">
              {p.where.title}
            </h2>
            <p className="t-lede mt-6 max-w-[50ch] text-stone">{p.where.body}</p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {p.where.cities.map((c) => (
                <li key={c} className="rounded-full bg-white px-4 py-2.5 font-medium ring-1 ring-night/10">
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal-right self-start rounded-[1.25rem] border-2 border-dashed border-night/20 p-7 sm:p-8">
            <h2 className="t-display t-m">{p.not.title}</h2>
            <p className="mt-4 text-stone">{p.not.body}</p>
          </div>
        </div>
      </section>

      <CtaBand t={t} locale={locale} />
    </>
  );
}
