import Link from "next/link";
import { href, type Locale } from "@/lib/i18n";
import type { Dict } from "@/content";
import { Beacon } from "./Blocks";
import { SkylineStrip } from "./Canal";

export function PageHero({
  label,
  title,
  sub,
  t,
  locale,
  seed,
}: {
  label: string;
  title: string;
  sub: string;
  t: Dict;
  locale: Locale;
  seed: number;
}) {
  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden pt-32 sm:pt-36 lg:pt-44">
      <div className="wrap">
        <p className="t-label flex items-center gap-3 text-beacon">
          <Beacon />
          {label}
        </p>
        <h1 id="page-title" className="enter-h t-display mt-6 max-w-[16ch] text-[clamp(2.75rem,6.6vw,5.75rem)]">
          {title}
        </h1>
        <div className="enter mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end" style={{ "--delay": "100ms" } as React.CSSProperties}>
          <p className="t-lede max-w-[52ch] text-mist">{sub}</p>
          <div className="flex flex-wrap items-center gap-3">
            <Link href={href(locale, "offer")} className="btn btn-primary">
              {t.nav.offer} <span aria-hidden="true" className="arr">→</span>
            </Link>
            <a href={`tel:${t.footer.phoneHref}`} className="btn btn-ghost">
              {t.footer.phone}
            </a>
          </div>
        </div>
      </div>
      <SkylineStrip seed={seed} className="reveal-strip mt-14 block h-[max(5.5rem,6.25vw)] w-full lg:mt-20" />
    </section>
  );
}
