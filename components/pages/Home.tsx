import { getDict } from "@/content";
import type { Locale } from "@/lib/i18n";
import { CanalScene, TypeArt } from "../Canal";
import { OfferForm } from "../OfferForm";
import { Beacon, Check, Cross, CtaBand, Faq, TextLink, TrustList } from "../Blocks";
import { LogoMark } from "../Logo";

export function HomePage({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const h = t.home;

  return (
    <>
      {/* Hero */}
      <section aria-labelledby="hero-title" className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-40">
        <div className="wrap">
          {/* From 1280px wide this block is exactly as wide as the headline's longest line.
              The content below doesn't add to that width (contain: inline-size), it fills it. */}
          <div className="xl:mx-auto xl:w-fit xl:max-w-full">
          <p className="t-label flex items-center gap-3 text-beacon">
            <Beacon />
            {h.label}
          </p>
          <h1 id="hero-title" className="enter-h t-display t-xl mt-6 max-w-[18ch] xl:max-w-none">
            {h.titleLines.map((line, i) => {
              const last = i === h.titleLines.length - 1;
              return (
                <span key={line} className="xl:block">
                  {line}{" "}
                  {last && !h.accentOwnLine && <span className="text-beacon">{h.titleAccent}</span>}
                </span>
              );
            })}
            {h.accentOwnLine && <span className="text-beacon xl:block">{h.titleAccent}</span>}
          </h1>
          <div className="mt-8 grid items-start gap-10 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,29rem)] lg:gap-16 xl:grid-cols-[minmax(0,1fr)_minmax(0,0.68fr)] xl:gap-x-[4%] xl:[contain:inline-size]">
            <div>
              <p className="enter t-lede max-w-[46ch] text-mist" style={{ "--delay": "80ms" } as React.CSSProperties}>
                {h.sub}
              </p>
              <TrustList items={t.trust} className="enter mt-9 max-w-[36rem]" />
            </div>
            <div className="enter relative z-10 lg:mb-[-9rem]" style={{ "--delay": "160ms" } as React.CSSProperties}>
              <OfferForm t={t} locale={locale} variant="compact" idPrefix="hero" />
            </div>
          </div>
          </div>
        </div>
        <CanalScene className="hero-drift pointer-events-none mt-6 block h-[max(13rem,15.84vw)] w-full" />
      </section>

      {/* The law + comparison */}
      <section aria-labelledby="law-title" className="on-light bg-chalk text-night">
        <div className="wrap pb-[calc(var(--section)+1rem)] pt-[var(--section)]">
          <div className="reveal-wipe">
            <p className="t-label flex items-center gap-3 text-brick">
              <Beacon />
              {h.law.label}
            </p>
            <h2 id="law-title" className="t-display t-xl mt-5">
              {h.law.title}
            </h2>
          </div>
          <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-20">
            <p className="reveal-left t-lede max-w-[58ch]">{h.law.body}</p>
            <p className="reveal-right t-display self-end text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.05] lg:border-l-4 lg:border-beacon lg:pl-7">
              {h.law.problem}
            </p>
          </div>

          {/* Comparison: tablet and desktop */}
          <div className="reveal-pop relative mt-20 hidden md:block lg:mt-24">
            <div aria-hidden="true" className="absolute inset-y-0 left-0 right-[40%] rounded-l-[1.25rem] bg-white ring-1 ring-night/10" />
            <div
              aria-hidden="true"
              className="absolute -inset-y-6 right-0 w-[40%] rounded-[1.25rem] bg-night shadow-[0_40px_80px_-40px_rgba(10,21,32,0.7)]"
            />
            <table className="relative w-full table-fixed border-collapse text-left">
              <colgroup>
                <col className="w-[24%]" />
                <col className="w-[36%]" />
                <col className="w-[40%]" />
              </colgroup>
              <thead>
                <tr>
                  <td className="px-8 pb-6 pt-8" />
                  <th scope="col" className="px-8 pb-6 pt-8 text-left align-bottom">
                    <span className="t-display block text-[clamp(1.25rem,1.8vw,1.625rem)] leading-none text-stone">{h.law.cols[1]}</span>
                  </th>
                  <th scope="col" className="px-9 pb-6 pt-8 text-left align-bottom">
                    <span className="flex items-center gap-3">
                      <LogoMark className="h-7 w-auto text-chalk" />
                      <span className="t-display block text-[clamp(1.25rem,1.8vw,1.625rem)] leading-none text-chalk">{h.law.cols[2]}</span>
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {h.law.rows.map(([label, usual, us]) => (
                  <tr key={label}>
                    <th scope="row" className="border-t border-night/10 px-8 py-7 text-left align-top text-[1.0625rem] font-semibold">
                      {label}
                    </th>
                    <td className="border-t border-night/10 px-8 py-7 align-top text-stone">
                      <span className="flex gap-3">
                        <Cross className="mt-1 shrink-0 text-stone/70" />
                        {usual}
                      </span>
                    </td>
                    <td className="border-t border-quay px-9 py-7 align-top text-[1.0625rem] text-chalk">
                      <span className="flex gap-3">
                        <Check className="mt-1 shrink-0 text-beacon" />
                        {us}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Comparison: phone, one card per row */}
          <ul className="stagger mt-14 grid gap-4 md:hidden">
            {h.law.rows.map(([label, usual, us]) => (
              <li key={label} className="reveal overflow-hidden rounded-[1.25rem] bg-white ring-1 ring-night/10">
                <p className="t-display px-5 pt-5 text-xl">{label}</p>
                <p className="flex gap-3 px-5 pb-5 pt-3 text-stone">
                  <Cross className="mt-1 shrink-0 text-stone/70" />
                  <span>
                    <span className="block text-sm font-semibold text-night/70">{h.law.cols[1]}</span>
                    {usual}
                  </span>
                </p>
                <p className="flex gap-3 bg-night px-5 py-5 text-chalk">
                  <Check className="mt-1 shrink-0 text-beacon" />
                  <span>
                    <span className="block text-sm font-semibold text-beacon">{h.law.cols[2]}</span>
                    {us}
                  </span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Numbers */}
      <section aria-label="Huurbaken in numbers" className="border-b border-quay">
        <div className="wrap">
          <dl className="stagger grid grid-cols-2 lg:grid-cols-4">
            {h.numbers.map((n, i) => (
              <div
                key={n.label}
                className={`reveal-pop flex flex-col-reverse justify-end gap-3 border-quay py-10 sm:py-14 ${i % 2 === 1 ? "border-l pl-5 sm:pl-8" : "pr-5"} ${
                  i > 1 ? "border-t lg:border-t-0" : ""
                } ${i >= 1 ? "lg:border-l lg:pl-8" : ""}`}
              >
                <dt className="max-w-[16ch] text-mist">{n.label}</dt>
                <dd className="t-display text-[clamp(3.5rem,7vw,6rem)] leading-none">
                  {n.value}
                  {n.unit && <span className="ml-2 text-[0.38em] text-beacon">{n.unit}</span>}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Steps */}
      <section aria-labelledby="steps-title">
        <div className="wrap section">
          <div className="reveal-wipe flex flex-wrap items-end justify-between gap-6">
            <h2 id="steps-title" className="t-display t-l max-w-[18ch]">
              {h.steps.title}
            </h2>
            <TextLink to="how" locale={locale}>
              {h.steps.link}
            </TextLink>
          </div>
          <ol className="stagger mt-14 grid gap-5 lg:grid-cols-3">
            {h.steps.items.map((s, i) => (
              <li key={s.title} className="reveal lift relative rounded-[1.25rem] border border-quay bg-tide p-7 hover:border-mist/40 sm:p-8">
                <span className="t-display grid size-14 place-items-center bg-beacon text-[2rem] text-night">{i + 1}</span>
                <h3 className="t-display t-m mt-8">{s.title}</h3>
                <p className="mt-3 text-mist">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What we buy */}
      <section aria-labelledby="buy-title" className="on-light bg-chalk text-night">
        <div className="wrap section grid items-center gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div className="reveal-left">
            <h2 id="buy-title" className="t-display t-l">
              {h.buy.title}
            </h2>
            <p className="t-lede mt-6 max-w-[44ch] text-stone">{h.buy.body}</p>
            <div className="mt-8 text-brick">
              <TextLink to="buy" locale={locale}>
                {h.buy.link}
              </TextLink>
            </div>
          </div>
          <ul className="stagger grid grid-cols-2 gap-3 sm:grid-cols-3">
            {t.buy.types.slice(0, 6).map((ty, i) => (
              <li
                key={ty.key}
                className={`reveal-pop lift overflow-hidden rounded-[1.25rem] bg-night text-chalk ${i > 3 ? "hidden sm:block" : ""}`}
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
          <h2 id="quotes-title" className="reveal-wipe t-display t-l max-w-[22ch]">
            {h.quotes.title}
          </h2>
          <ul className="stagger mt-14 grid gap-5 lg:grid-cols-3">
            {h.quotes.items.map((q) => (
              <li key={q.name} className="reveal">
                <figure className="lift flex h-full flex-col rounded-[1.25rem] border border-quay bg-tide p-7 hover:border-mist/40 sm:p-8">
                  <svg width="34" height="26" viewBox="0 0 34 26" aria-hidden="true" className="text-quay">
                    <path d="M0 26V14L6 0h6L8 12h6v14zm20 0V14L26 0h6l-4 12h6v14z" fill="currentColor" />
                  </svg>
                  <blockquote className="mt-6 flex-1 text-lg leading-relaxed">{q.quote}</blockquote>
                  <figcaption className="mt-8 border-t border-quay pt-5">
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
      <section id="faq" aria-label={t.faqTitle} className="on-light scroll-mt-24 bg-chalk text-night">
        <div className="wrap section">
          <Faq title={t.faqTitle} items={[...h.faq, ...t.how.faq]} light />
        </div>
      </section>

      <CtaBand t={t} locale={locale} />
    </>
  );
}
