import { getDict } from "@/content";
import type { Locale } from "@/lib/i18n";
import { PageHero } from "../PageHero";
import { LogoMark } from "../Logo";
import { CtaBand } from "../Blocks";

export function AboutPage({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const p = t.about;
  return (
    <>
      <PageHero label={p.label} title={p.title} sub={p.sub} t={t} locale={locale} seed={14} />

      <section aria-label="Facts" className="border-y border-quay">
        <div className="wrap">
          <dl className="stagger grid grid-cols-2 lg:grid-cols-4">
            {p.facts.map((f, i) => (
              <div
                key={f.label}
                className={`reveal-pop flex flex-col-reverse justify-end gap-3 border-quay py-10 sm:py-12 ${i % 2 === 1 ? "border-l pl-5 sm:pl-8" : "pr-5"} ${
                  i > 1 ? "border-t lg:border-t-0" : ""
                } ${i >= 1 ? "lg:border-l lg:pl-8" : ""}`}
              >
                <dt className="max-w-[16ch] text-mist">{f.label}</dt>
                <dd className="t-display text-[clamp(3rem,6vw,5rem)] leading-none">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="name-title" className="on-light bg-chalk text-night">
        <div className="wrap section grid items-center gap-12 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <div className="reveal-pop grid aspect-square max-w-[26rem] place-items-center rounded-[1.25rem] bg-night p-[18%] text-chalk">
            <LogoMark className="h-auto w-full" />
          </div>
          <div className="reveal-right">
            <h2 id="name-title" className="t-display t-l">
              {p.name.title}
            </h2>
            <p className="t-lede mt-6 max-w-[50ch] text-stone">{p.name.body}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="values-title">
        <div className="wrap section">
          <h2 id="values-title" className="reveal-wipe t-display t-l">
            {p.values.title}
          </h2>
          <ul className="stagger mt-14 grid gap-5 md:grid-cols-3">
            {p.values.items.map((v) => (
              <li key={v.title} className="reveal lift rounded-[1.25rem] border border-quay bg-tide p-7 hover:border-mist/40 sm:p-8">
                <span aria-hidden="true" className="block h-2 w-10 bg-quay" />
                <h3 className="t-display t-m mt-6">{v.title}</h3>
                <p className="mt-3 text-mist">{v.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="team-title" className="on-light bg-chalk text-night">
        <div className="wrap section">
          <h2 id="team-title" className="reveal-wipe t-display t-l">
            {p.team.title}
          </h2>
          <ul className="stagger mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {p.team.items.map((m) => (
              <li key={m.name} className="reveal lift overflow-hidden rounded-[1.25rem] bg-white ring-1 ring-night/10">
                <div className="relative grid aspect-[4/3] place-items-center bg-night">
                  <span className="t-display text-[clamp(2.5rem,5vw,3.5rem)] text-chalk">{m.initials}</span>
                  <span aria-hidden="true" className="absolute bottom-0 left-1/2 h-2 w-12 -translate-x-1/2 bg-quay" />
                </div>
                <div className="p-5">
                  <p className="font-semibold">{m.name}</p>
                  <p className="text-sm text-stone">{m.role}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand t={t} locale={locale} />
    </>
  );
}
