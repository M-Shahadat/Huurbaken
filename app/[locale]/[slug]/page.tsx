import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Page } from "@/components/Page";
import { HowPage } from "@/components/pages/How";
import { BuyPage } from "@/components/pages/Buy";
import { AboutPage } from "@/components/pages/About";
import { OfferPage } from "@/components/pages/Offer";
import { getDict } from "@/content";
import { alternates, locales, pageFromSlug, pageKeys, slugs, type Locale } from "@/lib/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    pageKeys.filter((k) => k !== "home").map((k) => ({ locale, slug: slugs[k][locale] })),
  );
}

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const page = pageFromSlug(locale, slug);
  if (!page) return {};
  const m = getDict(locale).meta[page];
  return {
    title: m.title,
    description: m.description,
    alternates: alternates(locale, page),
    openGraph: { title: m.title, description: m.description, type: "website", locale: locale === "nl" ? "nl_NL" : "en_GB", siteName: "Huurbaken" },
  };
}

const VIEWS = { how: HowPage, buy: BuyPage, about: AboutPage, offer: OfferPage } as const;

export default async function SubPage({ params }: Props) {
  const { locale, slug } = await params;
  const page = pageFromSlug(locale, slug);
  if (!page || page === "home") notFound();
  const View = VIEWS[page];
  return (
    <Page locale={locale} page={page}>
      <View locale={locale} />
    </Page>
  );
}
