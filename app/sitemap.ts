import type { MetadataRoute } from "next";
import { SITE_URL, href, locales, pageKeys } from "@/lib/i18n";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((l) =>
    pageKeys.map((p) => ({
      url: `${SITE_URL}${href(l, p)}`,
      alternates: { languages: { nl: `${SITE_URL}${href("nl", p)}`, en: `${SITE_URL}${href("en", p)}` } },
      changeFrequency: "monthly" as const,
      priority: p === "home" ? 1 : p === "offer" ? 0.9 : 0.7,
    })),
  );
}
