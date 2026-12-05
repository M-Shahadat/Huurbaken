import { getDict } from "@/content";
import type { Locale } from "@/lib/i18n";
import { CanalScene, TypeArt } from "../Canal";
import { OfferForm } from "../OfferForm";
import { Beacon, Check, CtaBand, Faq, TextLink, TrustList } from "../Blocks";

export function HomePage({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const h = t.home;

  return (
    <>
      {/* Hero */}
      <section aria-labelledby="hero-title" className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-40">
        <div className="wrap">
          <p className="t-label flex items-center gap-3 text-licht">
            <Beacon />
            {h.label}
          </p>
          <h1 id="hero-title" className="t-display t-xl mt-6 max-w-[18ch]">
            {h.title} <span className="text-licht">{h.titleAccent}</span>
          </h1>
          <div className="mt-8 grid items-start gap-10 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,29rem)] lg:gap-16">
            <div>
              <p className="t-lede max-w-[46ch] text-mist">{h.sub}</p>
              <TrustList items={t.trust} className="mt-8 max-w-xl" />
            </div>
            <div className="relative z-10 lg:mb-[-9rem]">
              <OfferForm t={t} locale={locale} variant="compact" idPrefix="hero" />
            </div>
          </div>
        </div>
        <CanalScene className="pointer-events-none mt-4 block h-[clamp(12rem,26vw,24rem)] w-full" />
      </section>

      {/* The law + comparison */}
      <section aria-labelledby="law-title" className="on-light bg-kalk text-nacht">
        <div className="wrap section">
          <p className="t-label flex items-center gap-3 text-baksteen">
            <Beacon />
            {h.law.label}
          </p>
          <h2 id="law-title" className="t-display t-xl mt-5">
            {h.law.title}
          </h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-16">
            <p className="t-lede max-w-[58ch]">{h.law.body}</p>
            <p className="text-xl font-semibold leading-snug lg:border-l-4 lg:border-licht lg:pl-6">{h.law.problem}</p>
          </div>

          {/* Desktop/tablet table */}
          <div className="mt-14 hidden overflow-hidden rounded-[1.25rem] border border-nacht/10 bg-white md:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr>
                  <th scope="col" className="w-[22%] p-5">
                    <span className="sr-only">{h.law.cols[0] || "—"}</span>
                  </th>
                  <th scope="col" className="t-label w-[36%] p-5 text-steen">
                    {h.law.cols[1]}
                  </th>
                  <th scope="col" className="t-label w-[42%] bg-nacht p-5 text-licht">
                    {h.law.cols[2]}
                  </th>
                </tr>
              </thead>
              <tbody>
                {h.law.rows.map(([label, usual, us]) => (
                  <tr key={label} className="border-t border-nacht/10">
                    <th scope="row" className="p-5 align-top font-semibold">
                      {label}
                    </th>
                    <td className="p-5 align-top text-steen">{usual}</td>
                    <td className="border-t border-kade bg-nacht p-5 align-top text-kalk">
                      <span className="flex gap-3">
                        <Check className="mt-1 shrink-0 text-licht" />
                        {us}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Phone: one card per row */}
          <ul className="mt-10 grid gap-3 md:hidden">
            {h.law.rows.map(([label, usual, us]) => (
              <li key={label} className="overflow-hidden rounded-2xl border border-nacht/10 bg-white">
                <p className="px-5 pt-4 font-semibold">{label}</p>
                <p className="px-5 pb-4 pt-1 text-steen">
                  <span className="t-label block text-[0.6875rem]">{h.law.cols[1]}</span>
                  {usual}
                </p>
                <p className="bg-nacht px-5 py-4 text-kalk">
                  <span className="t-label block text-[0.6875rem] text-licht">{h.law.cols[2]}</span>
                  {us}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Numbers */}
      <section aria-label="Huurbaken in numbers" className="border-b border-kade">
        <div className="wrap">
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {h.numbers.map((n, i) => (
              <div
                key={n.label}
                className={`flex flex-col-reverse justify-end gap-3 border-kade py-10 sm:py-14 ${i % 2 === 1 ? "border-l pl-5 sm:pl-8" : "pr-5"} ${
                  i > 1 ? "border-t lg:border-t-0" : ""
                } ${i >= 1 ? "lg:border-l lg:pl-8" : ""}`}
              >
                <dt className="max-w-[16ch] text-mist">{n.label}</dt>
                <dd className="t-display text-[clamp(3.5rem,7vw,6rem)] leading-none">
                  {n.value}
                  {n.unit && <span className="ml-2 text-[0.38em] text-licht">{n.unit}</span>}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Steps */}
      <section aria-labelledby="steps-title">
        <div className="wrap section">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="steps-title" className="t-display t-l max-w-[18ch]">
              {h.steps.title}
            </h2>
            <TextLink to="how" locale={locale}>
              {h.steps.link}
            </TextLink>
          </div>
          <ol className="mt-14 grid gap-5 lg:grid-cols-3">
            {h.steps.items.map((s, i) => (
              <li key={s.title} className="relative rounded-[1.25rem] border border-kade bg-getij p-7 sm:p-8">
                <span className="t-display grid size-14 place-items-center bg-licht text-[2rem] text-nacht">{i + 1}</span>
                <h3 className="t-display t-m mt-8">{s.title}</h3>
                <p className="mt-3 text-mist">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What we buy */}
      <section aria-labelledby="buy-title" className="on-light bg-kalk text-nacht">
        <div className="wrap section grid items-center gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div>
            <h2 id="buy-title" className="t-display t-l">
              {h.buy.title}
            </h2>
            <p className="t-lede mt-6 max-w-[44ch] text-steen">{h.buy.body}</p>
            <div className="mt-8 text-baksteen">
              <TextLink to="buy" locale={locale}>
                {h.buy.link}
              </TextLink>
            </div>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {t.buy.types.slice(0, 6).map((ty, i) => (
              <li
                key={ty.key}
                className={`overflow-hidden rounded-2xl bg-nacht text-kalk ${i > 3 ? "hidden sm:block" : ""}`}
              >
                <TypeArt type={ty.key} className="block h-auto w-full px-3 pt-5" />
                <p className="px-4 pb-4 pt-3 text-[0.9375rem] font-semibold leading-snug">{ty.title}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Quotes */}
      <section aria-labelledby="quotes-title">
        <div className="wrap section">
          <h2 id="quotes-title" className="t-display t-l max-w-[22ch]">
            {h.quotes.title}
          </h2>
          <ul className="mt-14 grid gap-5 lg:grid-cols-3">
            {h.quotes.items.map((q) => (
              <li key={q.name}>
                <figure className="flex h-full flex-col rounded-[1.25rem] border border-kade bg-getij p-7 sm:p-8">
                  <svg width="34" height="26" viewBox="0 0 34 26" aria-hidden="true" className="text-licht">
                    <path d="M0 26V14L6 0h6L8 12h6v14zm20 0V14L26 0h6l-4 12h6v14z" fill="currentColor" />
                  </svg>
                  <blockquote className="mt-6 flex-1 text-lg leading-relaxed">{q.quote}</blockquote>
                  <figcaption className="mt-8 border-t border-kade pt-5">
                    <span className="block font-semibold">{q.name}</span>
                    <span className="text-sm text-mist">{q.detail}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section aria-label={t.faqTitle} className="on-light bg-kalk text-nacht">
        <div className="wrap section">
          <Faq title={t.faqTitle} items={h.faq} light />
        </div>
      </section>

      <CtaBand t={t} locale={locale} />
    </>
  );
}
