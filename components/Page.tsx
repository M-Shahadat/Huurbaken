import { Header } from "./Header";
import { Footer } from "./Footer";
import { RevealOnScroll } from "./RevealOnScroll";
import { getDict } from "@/content";
import type { Locale, PageKey } from "@/lib/i18n";

export function Page({ locale, page, children }: { locale: Locale; page: PageKey; children: React.ReactNode }) {
  const t = getDict(locale);
  return (
    <>
      <Header locale={locale} page={page} t={t} />
      <main id="main">{children}</main>
      <Footer locale={locale} t={t} />
      {/* Inside the page (not the layout) so it runs only after this page has hydrated */}
      <RevealOnScroll />
    </>
  );
}
