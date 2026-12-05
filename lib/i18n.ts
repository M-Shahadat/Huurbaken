export const locales = ["nl", "en"] as const;
export type Locale = (typeof locales)[number];

export const pageKeys = ["home", "how", "buy", "about", "offer"] as const;
export type PageKey = (typeof pageKeys)[number];

/** Localised URL slug for every page. Home has no slug. */
export const slugs: Record<PageKey, Record<Locale, string>> = {
  home: { nl: "", en: "" },
  how: { nl: "hoe-het-werkt", en: "how-it-works" },
  buy: { nl: "wat-we-kopen", en: "what-we-buy" },
  about: { nl: "over-ons", en: "about" },
  offer: { nl: "bod-aanvragen", en: "get-an-offer" },
};

export const SITE_URL = "https://huurbaken.pages.dev";

export function isLocale(v: string): v is Locale {
  return (locales as readonly string[]).includes(v);
}

export function href(locale: Locale, page: PageKey): string {
  const s = slugs[page][locale];
  return s ? `/${locale}/${s}/` : `/${locale}/`;
}

export function pageFromSlug(locale: Locale, slug: string): PageKey | undefined {
  return pageKeys.find((k) => k !== "home" && slugs[k][locale] === slug);
}

export function alternates(locale: Locale, page: PageKey) {
  return {
    canonical: href(locale, page),
    languages: {
      nl: href("nl", page),
      en: href("en", page),
      "x-default": href("nl", page),
    },
  };
}
