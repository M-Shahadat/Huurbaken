import { getDict } from "@/content";
import type { Locale } from "@/lib/i18n";
import { PageHero } from "../PageHero";
import { Beacon, Check, CtaBand, Faq } from "../Blocks";

export function HowPage({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const p = t.how;
  return (
    <>
      <PageHero label={p.label} title={p.title} sub={p.sub} t={t} locale={locale} seed={5} />

      <section aria-label={p.label} className="on-light bg-chalk text-night">
        <div className="wrap section">
          <ol className="stagger relative grid gap-4">
            {p.steps.map((s, i) => (
              <li
                key={s.title}
                className="reveal grid gap-6 rounded-[1.25rem] bg-white p-6 ring-1 ring-night/10 sm:p-8 md:grid-cols-[4.5rem_minmax(0,1fr)] md:gap-x-8 lg:grid-cols-[4.5rem_minmax(0,19rem)_minmax(0,1fr)] lg:gap-10"
              >
                <span className="t-display grid size-16 place-items-center bg-night text-[2.25rem] text-chalk">
                  {i + 1}
                </span>
                <div>
                  <p className="t-label text-brick">{s.time}</p>
                  <h2 className="t-display t-m mt-2">{s.title}</h2>
                </div>
                <p className="max-w-[60ch] text-lg text-stone md:col-start-2 lg:col-start-auto lg:pt-1">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="needs-title">
        <div className="wrap section grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="reveal-left">
            <h2 id="needs-title" className="t-display t-l">
              {p.needs.title}
            </h2>
            <ul className="mt-10 grid gap-4">
              {p.needs.items.map((n) => (
                <li key={n} className="flex gap-4 border-b border-quay pb-4 text-lg">
                  <Check className="mt-1.5 shrink-0 text-beacon" />
                  {n}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-mist">{p.needs.note}</p>
          </div>
          <div className="reveal-right rounded-[1.25rem] bg-chalk p-7 text-night sm:p-10">
            <h2 className="t-display text-[clamp(2rem,3.6vw,3.25rem)]">{p.tenants.title}</h2>
            <p className="t-lede mt-6 text-stone">{p.tenants.body}</p>
            <ul className="stagger mt-8 grid grid-cols-2 gap-3">
              {p.tenants.points.map((pt) => (
                <li key={pt} className="reveal-pop flex items-center gap-3 rounded-xl bg-white px-4 py-4 font-semibold ring-1 ring-night/10">
                  <Beacon />
                  {pt}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-label={t.faqTitle} className="border-t border-quay">
        <div className="wrap section">
          <Faq title={t.faqTitle} items={p.faq} />
        </div>
      </section>

      <CtaBand t={t} locale={locale} />
    </>
  );
}
