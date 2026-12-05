import { getDict } from "@/content";
import type { Locale } from "@/lib/i18n";
import { OfferForm } from "../OfferForm";
import { Beacon, Faq, TrustList } from "../Blocks";
import { SkylineStrip } from "../Canal";

export function OfferPage({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const p = t.offer;
  return (
    <>
      <section aria-labelledby="page-title" className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-40">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="t-label flex items-center gap-3 text-beacon">
              <Beacon />
              {p.label}
            </p>
            <h1 id="page-title" className="enter-h t-display mt-6 text-[clamp(2.5rem,4.6vw,4.25rem)]">
              {p.title}
            </h1>
            <p className="t-lede mt-6 max-w-[44ch] text-mist">{p.sub}</p>

            <div className="mt-10 hidden lg:block">
              <NextSteps t={t} />
            </div>
          </div>

          <div className="enter" style={{ "--delay": "120ms" } as React.CSSProperties}>
            <OfferForm t={t} locale={locale} variant="full" idPrefix="offer" />
          </div>

          <div className="lg:hidden">
            <NextSteps t={t} />
          </div>
        </div>
        <SkylineStrip seed={21} className="reveal-strip mt-16 block h-[max(5rem,6.25vw)] w-full lg:mt-24" />
      </section>

      <section aria-label={t.faqTitle} className="on-light bg-chalk text-night">
        <div className="wrap section">
          <Faq title={t.faqTitle} items={t.home.faq} light />
        </div>
      </section>
    </>
  );
}

function NextSteps({ t }: { t: ReturnType<typeof getDict> }) {
  const p = t.offer;
  return (
    <div className="grid gap-8">
      <div>
        <h2 className="t-label text-mist">{p.nextTitle}</h2>
        <ol className="mt-4 grid gap-3">
          {p.next.map((s, i) => (
            <li key={s} className="flex gap-4">
              <span className="t-label grid size-7 shrink-0 place-items-center bg-beacon text-night">{i + 1}</span>
              <span className="pt-0.5">{s}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="rounded-[1.25rem] border border-quay p-5">
        <h2 className="t-label text-mist">{p.callTitle}</h2>
        <a href={`tel:${t.footer.phoneHref}`} className="t-display mt-2 block text-3xl underline-offset-4 hover:underline">
          {t.footer.phone}
        </a>
        <p className="mt-1 text-sm text-mist">{t.footer.hours}</p>
      </div>
      <TrustList items={t.trust} />
    </div>
  );
}
