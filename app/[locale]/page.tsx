import type { Metadata } from "next";
import { Page } from "@/components/Page";
import { HomePage } from "@/components/pages/Home";
import { getDict } from "@/content";
import { alternates, type Locale } from "@/lib/i18n";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const m = getDict(locale).meta.home;
  return {
    title: m.title,
    description: m.description,
    alternates: alternates(locale, "home"),
    openGraph: { title: m.title, description: m.description, type: "website", locale: locale === "nl" ? "nl_NL" : "en_GB", siteName: "Huurbaken" },
  };
}

export default async function Home({ params }: Props) {
  const { locale } = await params;
  return (
    <Page locale={locale} page="home">
      <HomePage locale={locale} />
    </Page>
  );
}
